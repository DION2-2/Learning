import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';

import * as schema from './schema';

declare global {
  var __bookingPool: Pool | undefined;
}

function createPool() {
  const connectionString = process.env.DATABASE_URL;

  if (!connectionString) {
    throw new Error('DATABASE_URL is not set.');
  }

  return new Pool({
    connectionString,
    ssl: connectionString.includes('sslmode=require') ? undefined : { rejectUnauthorized: false },
  });
}

export function getDb() {
  const pool = globalThis.__bookingPool ?? createPool();

  if (process.env.NODE_ENV !== 'production') {
    globalThis.__bookingPool = pool;
  }

  return drizzle(pool, { schema });
}
