import { Prisma } from '@prisma/client';

// Códigos do Prisma para falha de conexão, tempo esgotado ou pool sem conexões livres.
const UNAVAILABLE_CODES = new Set(['P1001', 'P1002', 'P1008', 'P1017', 'P2024']);

// Indisponibilidade temporária do banco. Outros erros (consulta inválida, bug) não entram aqui,
// para que continuem visíveis como HTTP 500 em vez de mascarados por um 503.
export function databaseUnavailable(error: unknown) {
  if (error instanceof Prisma.PrismaClientInitializationError) return true;
  if (error instanceof Prisma.PrismaClientKnownRequestError) return UNAVAILABLE_CODES.has(error.code);
  if (error instanceof Prisma.PrismaClientUnknownRequestError) {
    return /connection (?:refused|reset|closed|terminated)|server closed the connection|timed out/i.test(error.message);
  }
  return false;
}
