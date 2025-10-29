module.exports = {
  apps: [
    {
      name: "ihub-frontend",
      script: ".output/server/index.mjs",
      cwd: process.cwd(),
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: "1G",
      env: {
        NODE_ENV: "development",
        PORT: 8105,
        HOST: "0.0.0.0",
      },
      env_production: {
        NODE_ENV: "production",
        PORT: 8105,
        HOST: "0.0.0.0",
      },
      log_file: "./logs/ihub-frontend.log",
      out_file: "./logs/ihub-frontend-out.log",
      error_file: "./logs/ihub-frontend-error.log",
      log_date_format: "YYYY-MM-DD HH:mm:ss Z",
      merge_logs: true,
    },
  ],
};
