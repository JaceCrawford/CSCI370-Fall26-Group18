// This code defines all of the Environment Variables that are taken from .env
import { defineEnvVars } from "@sveltejs/kit/env";

export const variables = defineEnvVars({
  DB_HOST: { description: 'Postgres host' },
  DB_PORT: { description: 'Postgres port' },
  DB_USER: { description : 'Postgres user' },
  DB_PASSWORD: { description: 'Postgres password' },
  DB_NAME: { description: 'Name of Postgres database' }
});