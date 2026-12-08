// Sends Business Accounts queries whenever the business accounts page is clicked
import { loadQuery } from '#lib/server/loadQuery.js';
import { queries } from '#lib/server/queries.js';

export async function load({ url }) {
	return await loadQuery(queries.business, url);
}