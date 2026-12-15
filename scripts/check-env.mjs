import fs from 'node:fs';
import path from 'node:path';

const FORBIDDEN = [
  'SERVICE_ROLE',
  'SECRET',
  'sk_live',
  'DATABASE_URL',
  'OPENAI',
  'ANTHROPIC',
  'RESEND',
  'STRIPE',
  'PRIVATE_KEY',
];

const isForbiddenPublic = (key) =>
  key.startsWith('NEXT_PUBLIC_') &&
  FORBIDDEN.some((token) => key.toUpperCase().includes(token.toUpperCase()));

const leaked = new Set(Object.keys(process.env).filter(isForbiddenPublic));

for (const envFile of ['.env', '.env.local', '.env.production', '.env.production.local']) {
  const fullPath = path.join(process.cwd(), envFile);
  if (!fs.existsSync(fullPath)) continue;

  const lines = fs.readFileSync(fullPath, 'utf8').split(/\r?\n/);
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eqIndex = line.indexOf('=');
    if (eqIndex <= 0) continue;
    const key = line.slice(0, eqIndex).trim().replace(/^export\s+/, '');
    if (isForbiddenPublic(key)) {
      leaked.add(`${key} (${envFile})`);
    }
  }
}

if (leaked.size > 0) {
  console.error('NEXT_PUBLIC_ used on a secret env var:', [...leaked].join(', '));
  process.exit(1);
}
