enum DB {
  DB_HOST = 'DB_HOST',
  DB_PORT = 'DB_PORT',
  DB_USERNAME = 'DB_USERNAME',
  DB_PASSWORD = 'DB_PASSWORD',
  DB_NAME = 'DB_NAME',
}

export const ConfigServiceKeys = {
  PORT: 'PORT',
  NODE_ENV: 'NODE_ENV',
  SENTRY_DSN: 'SENTRY_DSN',
  TIMEZONE: 'TIMEZONE',
  ...DB
} as const;
 