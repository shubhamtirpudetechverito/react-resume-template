const { spawn } = require('child_process');
const child = spawn('sh', ['-c', "npx --no-install next start -p 3000"], {
  cwd: "/dist/app",
  env: {
    ...process.env,
    NODE_ENV: 'production',
    PORT: '3000',
    HOST: '0.0.0.0',
    // Meta-frameworks that read their own variable instead of PORT.
    NITRO_PORT: '3000',
    NITRO_HOST: '0.0.0.0',
    NUXT_PORT: '3000',
  },
  stdio: 'inherit',
});
for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => child.kill(signal));
}
child.on('exit', (code) => process.exit(code ?? 1));
