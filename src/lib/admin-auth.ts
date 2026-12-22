import { createHmac, randomUUID } from 'node:crypto';
import { isIP } from 'node:net';
import { cookies, headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { Prisma } from '@prisma/client';
import { db } from './db';
import { matchesPassword, SESSION_SECONDS, sessionToken, verifySessionToken } from './admin-token';

const sessionCookie = 'futuro_admin_session';
const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'strict',
  path: '/',
} as const;

function adminConfig() {
  const password = process.env.ADMIN_PASSWORD;
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!password || !secret || Buffer.byteLength(secret) < 32 || secret === password) return null;
  const signingKey = createHmac('sha256', secret).update('session\0').update(password).digest('hex');
  return { password, secret, signingKey };
}

export async function getAdminSession() {
  const config = adminConfig();
  const token = (await cookies()).get(sessionCookie)?.value;
  if (!config || !token) return null;

  const session = verifySessionToken(token, config.signingKey);
  if (!session) return null;
  return db.adminSession.findFirst({
    where: { id: session.id, expiresAt: new Date(session.expires) },
  });
}

export async function requireAdminSession() {
  const session = await getAdminSession();
  if (!session) redirect('/admin');
  return session;
}

async function consumeAttempt(transaction: Prisma.TransactionClient, key: string, limit: number) {
  // Uma única operação com bloqueio de linha reserva a tentativa antes da verificação da senha.
  const rows = await transaction.$queryRaw<{ attempts: number }[]>`
    INSERT INTO "AdminLoginAttempt" ("key", "attempts", "windowEnds")
    VALUES (${key}, 1, (statement_timestamp() AT TIME ZONE 'UTC') + INTERVAL '15 minutes')
    ON CONFLICT ("key") DO UPDATE SET
      "attempts" = CASE WHEN "AdminLoginAttempt"."windowEnds" <= (statement_timestamp() AT TIME ZONE 'UTC')
        THEN 1 ELSE "AdminLoginAttempt"."attempts" + 1 END,
      "windowEnds" = CASE WHEN "AdminLoginAttempt"."windowEnds" <= (statement_timestamp() AT TIME ZONE 'UTC')
        THEN EXCLUDED."windowEnds" ELSE "AdminLoginAttempt"."windowEnds" END
    WHERE "AdminLoginAttempt"."windowEnds" <= (statement_timestamp() AT TIME ZONE 'UTC')
      OR "AdminLoginAttempt"."attempts" < ${limit}
    RETURNING "attempts"
  `;
  return rows.length === 1;
}

export async function loginAdmin(password: FormDataEntryValue | null) {
  const config = adminConfig();
  if (!config || typeof password !== 'string' || password.length === 0 || password.length > 1024) return false;

  const requestHeaders = await headers();
  // Só cabeçalhos que a própria plataforma sobrescreve; qualquer outro poderia ser forjado pelo cliente.
  const forwarded = process.env.VERCEL === '1'
    ? requestHeaders.get('x-vercel-forwarded-for')?.trim()
    : process.env.FUTURO_AGORA_PLATAFORMA === 'netlify'
      ? requestHeaders.get('x-nf-client-connection-ip')?.trim()
      : null;
  const source = forwarded && isIP(forwarded) ? forwarded : 'shared';
  const key = createHmac('sha256', config.secret).update('login\0').update(source).digest('hex');

  const allowed = await db.$transaction(async (transaction) => {
    if (!(await consumeAttempt(transaction, key, 10))) return false;
    return consumeAttempt(transaction, 'global', 120);
  });
  if (!allowed || !matchesPassword(password, config.password)) return false;

  const id = randomUUID();
  const expires = Date.now() + SESSION_SECONDS * 1000;
  const now = new Date();
  await db.$transaction([
    db.adminSession.deleteMany({ where: { expiresAt: { lte: now } } }),
    db.adminLoginAttempt.deleteMany({ where: { windowEnds: { lte: now } } }),
    db.adminSession.create({ data: { id, expiresAt: new Date(expires) } }),
  ]);

  const cookieStore = await cookies();
  cookieStore.set(sessionCookie, sessionToken(id, expires, config.signingKey), {
    ...cookieOptions,
    maxAge: SESSION_SECONDS,
  });
  cookieStore.delete('admin_session');
  return true;
}

export async function logoutAdmin() {
  const session = await requireAdminSession();
  await db.adminSession.deleteMany({ where: { id: session.id } });
  (await cookies()).set(sessionCookie, '', { ...cookieOptions, maxAge: 0 });
}
