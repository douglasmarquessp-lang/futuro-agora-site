import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Prisma } from '@prisma/client';
import { databaseUnavailable } from '../src/lib/db-errors.ts';

const clientVersion = 'teste';

test('somente indisponibilidade do banco vira 503', () => {
  assert.equal(databaseUnavailable(new Prisma.PrismaClientInitializationError("Can't reach database server", clientVersion)), true);
  for (const code of ['P1001', 'P1002', 'P1008', 'P1017', 'P2024']) {
    assert.equal(databaseUnavailable(new Prisma.PrismaClientKnownRequestError('falha', { code, clientVersion })), true, code);
  }
  assert.equal(databaseUnavailable(new Prisma.PrismaClientUnknownRequestError('server closed the connection unexpectedly', { clientVersion })), true);
});

test('erros de aplicação continuam visíveis como 500', () => {
  assert.equal(databaseUnavailable(new Prisma.PrismaClientKnownRequestError('tabela ausente', { code: 'P2021', clientVersion })), false);
  assert.equal(databaseUnavailable(new Prisma.PrismaClientKnownRequestError('único', { code: 'P2002', clientVersion })), false);
  assert.equal(databaseUnavailable(new Prisma.PrismaClientUnknownRequestError('syntax error at or near', { clientVersion })), false);
  assert.equal(databaseUnavailable(new TypeError('undefined is not a function')), false);
  assert.equal(databaseUnavailable(undefined), false);
});
