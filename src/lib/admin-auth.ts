import { createHmac, randomUUID } from 'node:crypto';
import { isIP } from 'node:net';
import { cookies, headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { Prisma } from '@prisma/client';
import { db } from './db';
import { DEVICE_SECONDS, matchesPassword, SESSION_SECONDS, sessionToken, verifySessionToken } from './admin-token';

const sessionCookie = 'futuro_admin_session';
// Aparelho que já entrou com a senha correta. Não dá acesso ao painel: só separa a cota de tentativas.
const deviceCookie = 'futuro_admin_dispositivo';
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
  // Também derivada da senha: trocar a senha deixa de reconhecer todos os aparelhos.
  const deviceKey = createHmac('sha256', secret).update('dispositivo\0').update(password).digest('hex');
  return { password, secret, signingKey, deviceKey };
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

  // Um aparelho reconhecido tem cota própria e não usa a do endereço nem a global: quem tenta senhas em massa
  // esgota só as cotas comuns e não consegue bloquear o dono. Sem o cookie, as duas cotas continuam valendo.
  const cookieStore = await cookies();
  const deviceToken = cookieStore.get(deviceCookie)?.value;
  const device = deviceToken ? verifySessionToken(deviceToken, config.deviceKey, Date.now(), DEVICE_SECONDS) : null;

  const allowed = await db.$transaction(async (transaction) => {
    if (device) {
      const own = createHmac('sha256', config.secret).update('login-dispositivo\0').update(device.id).digest('hex');
      return consumeAttempt(transaction, own, 10);
    }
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

  cookieStore.set(sessionCookie, sessionToken(id, expires, config.signingKey), {
    ...cookieOptions,
    maxAge: SESSION_SECONDS,
  });
  const deviceExpires = Date.now() + DEVICE_SECONDS * 1000;
  cookieStore.set(deviceCookie, sessionToken(device?.id ?? randomUUID(), deviceExpires, config.deviceKey), {
    ...cookieOptions,
    path: '/admin',
    maxAge: DEVICE_SECONDS,
  });
  cookieStore.delete('admin_session');
  return true;
}

export async function logoutAdmin() {
  const session = await requireAdminSession();
  await db.adminSession.deleteMany({ where: { id: session.id } });
  (await cookies()).set(sessionCookie, '', { ...cookieOptions, maxAge: 0 });
}
