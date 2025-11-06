module.exports = {
  apps: [
    {
      name: 'caretaker_admin', // Customize with your app name
      script: 'pnpm', // Path to your main Express app file
      args: 'start',
      interpreter: '/bin/bash',
      instances: process.env.NEXT_WEB_CONCURRENCY || 2,
      exec_mode: 'cluster',
      watch: false, // Enable auto-restart on file changes (for development)
      ignore_watch: ['node_modules', 'logs'], // Ignore specific directories from auto-restart
      env: {
        NODE_ENV: 'production',
        PORT: process.env.NEXT_PORT || 9000, // Set your desired port
      },
      log_date_format: 'YYYY-MM-DD HH:mm:ss', // Customize log date format
      max_memory_restart: process.env.NEXT_MEMORY_RESTART || '512M',
      autorestart: true,
      min_uptime: '10s',
      max_restarts: 5,
      restart_delay: 5000,
      error_file: '/home/deploy/shared/panjeree_website/production/logs/error.log',
      out_file: '/home/deploy/shared/panjeree_website/production/logs/out.log',
      combine_logs: true,
      time: true,
    },
  ],
};
