const fs = require('fs');
const path = require('path');
const { Client } = require('pg');
require('dotenv').config({ path: path.resolve(process.cwd(), '.env') });

const client = new Client({
  host: process.env.POSTGRES_HOST || 'localhost',
  port: Number(process.env.POSTGRES_PORT || 5432),
  database: process.env.POSTGRES_DB || 'portal',
  user: process.env.POSTGRES_USER || 'portal_admin',
  password: process.env.POSTGRES_PASSWORD || 'portal_password'
});

async function run() {
  await client.connect();
  const sqlPath = path.resolve(process.cwd(), 'database/migrations/0001_schema.sql');
  const seedPath = path.resolve(process.cwd(), 'database/seeds/seed-data.sql');
  const migration = fs.readFileSync(sqlPath, 'utf8');
  const seed = fs.readFileSync(seedPath, 'utf8');
  await client.query(migration);
  await client.query(seed);
  console.log('Database schema and seed data have been applied.');
  await client.end();
}

run().catch((error) => {
  console.error('Database setup failed:', error);
  process.exit(1);
});
