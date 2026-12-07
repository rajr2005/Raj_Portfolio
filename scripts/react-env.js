const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const envPath = path.resolve(process.cwd(), '.env.local');

if (fs.existsSync(envPath)) {
  const envFile = fs.readFileSync(envPath, 'utf8');

  envFile.split(/\r?\n/).forEach((line) => {
    const match = line.match(/^([^#=]+)=(.*)$/);
    if (!match) return;

    const key = match[1].trim();
    let value = match[2].trim();
    if ((value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }

    if (process.env[key] === undefined) process.env[key] = value;
  });
}

const mappings = {
  VITE_EMAILJS_PUBLIC_KEY: 'REACT_APP_EMAILJS_PUBLIC_KEY',
  VITE_EMAILJS_TEMPLATE_ID: 'REACT_APP_EMAILJS_TEMPLATE_ID',
  VITE_EMAILJS_SERVICE_ID: 'REACT_APP_EMAILJS_SERVICE_ID'
};

Object.entries(mappings).forEach(([viteKey, reactKey]) => {
  if (process.env[viteKey] && process.env[reactKey] === undefined) {
    process.env[reactKey] = process.env[viteKey];
  }
});

const missingMappings = Object.entries(mappings)
  .filter(([viteKey]) => !process.env[viteKey])
  .map(([viteKey]) => viteKey);

if (process.argv[2] === 'build' && missingMappings.length > 0) {
  console.error(
    `Error: missing required EmailJS environment variables: ${missingMappings.join(', ')}`
  );
  process.exit(1);
}

const command = process.argv[2];
const reactScripts = path.resolve(process.cwd(), 'node_modules/react-scripts/bin/react-scripts.js');
const result = spawnSync(process.execPath, [reactScripts, command], {
  cwd: process.cwd(),
  env: process.env,
  stdio: 'inherit'
});

process.exit(result.status ?? 1);
