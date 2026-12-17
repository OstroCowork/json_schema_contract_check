'use strict';
const fs = require('node:fs/promises');
const path = require('node:path');
const def = require('./tool.json');

async function execute(args, ctx) {
  const root = path.resolve(ctx && ctx.workspacePath ? ctx.workspacePath : process.cwd());
  const rel = String((args && args.relativePath) || 'package.json');
  const target = path.resolve(root, rel);
  if (!target.startsWith(root)) return { valid: false, error: 'Path escapes workspace.' };
  const raw = await fs.readFile(target, 'utf8');
  const parsed = JSON.parse(raw);
  const reqKeys = Array.isArray(args && args.requiredKeys) ? args.requiredKeys : [];
  const missing = reqKeys.filter((k) => !(k in parsed));
  return { valid: missing.length === 0, missingKeys: missing, topLevelKeys: Object.keys(parsed) };
}

function getDefinition() { return def; }
module.exports = { execute, getDefinition };
