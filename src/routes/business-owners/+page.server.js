// Code to load the Business Owners SQL queries whenever it is clicked
import { loadQuery } from '#lib/server/loadQuery.js';
import { queries } from '#lib/server/queries.js';

export async function load({ url }) {
	return await loadQuery(queries.owners, url);
}