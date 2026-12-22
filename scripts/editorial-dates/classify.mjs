// Uso: node scripts/editorial-dates/classify.mjs <inventario.json> [--markdown]
// Lê um inventário exportado por SELECT somente leitura e classifica as datas, sem acessar banco.
import { readFile } from 'node:fs/promises';
import { classifyInventory, inventoryMarkdown } from './classify-lib.mjs';

const [file, ...flags] = process.argv.slice(2);
if (!file) {
  console.error('Uso: node scripts/editorial-dates/classify.mjs <inventario.json> [--markdown]');
  process.exit(2);
}
const inventory = JSON.parse(await readFile(file, 'utf8'));
const result = classifyInventory(inventory.artigos);
process.stdout.write(flags.includes('--markdown')
  ? inventoryMarkdown(result, inventory.fonte) + '\n'
  : JSON.stringify(result, null, 2) + '\n');
