// PM2 config for a Hostinger VPS: `npm ci && npm run build && pm2 start ecosystem.config.js`
module.exports = {
  apps: [
    {
      name: "chayatol",
      script: "server.js",
      instances: 1,
      exec_mode: "fork",
      max_memory_restart: "1G",
      env: {
        NODE_ENV: "production",
        PORT: 3000,
      },
    },
  ],
};
