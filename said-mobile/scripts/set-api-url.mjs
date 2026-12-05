#!/usr/bin/env node
/**
 * Actualiza la URL del backend en .env y eas.json de una sola vez.
 *
 * Uso:
 *   npm run set:api -- https://said-api-xxxx.onrender.com
 */
import fs from 'node:fs';
import path from 'node:path';

const raw = process.argv[2];
if (!raw || !/^https?:\/\//i.test(raw)) {
  console.error('Uso: npm run set:api -- https://tu-api.onrender.com');
  process.exit(1);
}

const url = raw.replace(/\/+$/, '');
const root = process.cwd();

// 1) .env (desarrollo local / Expo Go)
const envPath = path.join(root, '.env');
if (fs.existsSync(envPath)) {
  let env = fs.readFileSync(envPath, 'utf8');
  if (/^EXPO_PUBLIC_API_URL=/m.test(env)) {
    env = env.replace(/^EXPO_PUBLIC_API_URL=.*$/m, `EXPO_PUBLIC_API_URL=${url}`);
  } else {
    env += `\nEXPO_PUBLIC_API_URL=${url}\n`;
  }
  fs.writeFileSync(envPath, env, 'utf8');
}

// 2) eas.json (build del APK)
const easPath = path.join(root, 'eas.json');
const eas = JSON.parse(fs.readFileSync(easPath, 'utf8'));
for (const profile of Object.values(eas.build ?? {})) {
  profile.env = { ...(profile.env ?? {}), EXPO_PUBLIC_API_URL: url };
}
fs.writeFileSync(easPath, `${JSON.stringify(eas, null, 2)}\n`, 'utf8');

console.log(`✅ EXPO_PUBLIC_API_URL actualizada a ${url}`);
console.log('   - .env');
console.log('   - eas.json (perfiles preview y production)');
console.log('\nAhora genera el APK con: npm run build:apk');
