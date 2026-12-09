// Code to load the actual sql queries to the db file
// Handles all SQL queries 
import { error } from '@sveltejs/kit';
import { query } from './db.js';

const LIMIT = 50000;

// Turns a query's SQL into clean text, or explains exactly which entry is wrong
function clean(sql, where) {
	if (typeof sql !== 'string') {
		throw new Error(`${where} needs "sql" to be text in backticks, but is ${JSON.stringify(sql)}`);
	}
	return sql.trim().replace(/;+\s*$/, ''); // a trailing ; would break the wrapping
}

// Runs one query from queries.js: the first 1,000 rows plus the total count
async function run(q, params) {
	try {
		const sql = clean(q.sql, `Query "${q.label}"`);
		const [rows, [{ total }]] = await Promise.all([
			query(`SELECT * FROM (\n${sql}\n) AS q LIMIT ${LIMIT}`, params),
			query(`SELECT count(*)::int AS total FROM (\n${sql}\n) AS q`, params)
		]);
		return { rows, total };
	} catch (e) {
		error(400, `Query "${q.label}" failed: ${e.message}`);
	}
}

// Runs a query's chart SQL (if it has one) and shapes it for the chart component
async function runChart(q, params) {
	if (!q.chart) return null;
	try {
		const rows = await query(clean(q.chart.sql, `The chart of "${q.label}"`), params);
		return {
			type: q.chart.type,
			title: q.chart.title,
			labels: rows.map((r) => String(r.label)),
			values: rows.map((r) => Number(r.value))
		};
	} catch (e) {
		error(400, `Chart for "${q.label}" failed: ${e.message}`);
	}
}

// Picks a query from ?q=, fills $1 from ?v= if the query asks for input, and runs it
export async function loadQuery(list, url) {
	const chosen = list.find((q) => q.id === url.searchParams.get('q')) ?? list[0];
	const value = (url.searchParams.get('v') ?? '').trim();

	// What the page needs to draw the menu and the text box
	const menu = {
		queries: list.map(({ id, label }) => ({ id, label })),
		current: chosen.id,
		input: chosen.input ?? null,
		value
	};

	// A search query with nothing typed yet: show the page's default SELECT * query instead 
	// 	so that the user can see data to be able to base their search off of
	if (chosen.input && !value) {
		const fallback = list.find((q) => !q.input);
		if (!fallback) return { rows: [], total: 0, chart: null, waiting: true, showing: '', ...menu };

		const [result, chart] = await Promise.all([run(fallback, []), runChart(fallback, [])]);
		return { ...result, chart, waiting: true, showing: fallback.label, ...menu };
	}

	const params = chosen.input ? [value] : [];
	const [result, chart] = await Promise.all([run(chosen, params), runChart(chosen, params)]);
	return { ...result, chart, waiting: false, showing: '', ...menu };
}