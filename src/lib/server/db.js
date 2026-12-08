// Code to query postgresql api using the .env file to hide the environment variables
import pg from 'pg';
import { DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME } from '$app/env/private';

pg.types.setTypeParser(1082, (value) => value);

const pool = new pg.Pool({
  host: DB_HOST,
  port: Number(DB_PORT),
  user: DB_USER,
  password: DB_PASSWORD,
  database: DB_NAME,
  statement_timeout: 60000
});

export async function query(sql, params = []) {
	const result = await pool.query(sql, params);
	return result.rows;
}