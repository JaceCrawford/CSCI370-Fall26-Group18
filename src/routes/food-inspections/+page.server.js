// Code to send the Food Inspections SQL queries whenever the Food Inspections page is clicked
import { loadQuery } from '#lib/server/loadQuery.js';
import { queries } from '#lib/server/queries.js';

export async function load({ url }) {
	return await loadQuery(queries.inspections, url);
}