#! /usr/bin/env node

require('dotenv').config();
const { Client } = require('pg');

const SQL = `
  CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    message TEXT,
    author VARCHAR ( 50 ),
    added TIMESTAMP(0)
  );

  INSERT INTO messages (message, author, added)
  VALUES
    ('This is the first message on this project!', 'Visioness', NOW()),
    ('Hello World!', 'Visioness', NOW()),
    ('Testing database...', 'Visioness', NOW()),
    ('Feel free to add more messages below.', 'Visioness', NOW());
`;

async function main() {
  console.log('seeding...');

  const dbURL =
    process.env.DATABASE_URL ||
    `postgresql://${process.env.PGUSER}:${process.env.PGPASSWORD}@${
      process.env.PGHOST
    }:${process.env.PGPORT || 5432}/${process.env.PGDATABASE}`;

  const client = new Client({
    connectionString: dbURL,
    ssl: {
      require: true,
    },
  });

  try {
    await client.connect();
    await client.query(SQL);
    console.log('Done');
  } catch (err) {
    console.error('Error seeding database:', err);
  } finally {
    await client.end();
  }
}

main();
