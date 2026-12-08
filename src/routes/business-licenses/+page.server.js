// Sends Business License queries whenever the business licenses page is clicked
import { loadQuery } from '#lib/server/loadQuery.js';
import { queries } from '#lib/server/queries.js';

export async function load({ url }) {
	return await loadQuery(queries.licenses, url);
}