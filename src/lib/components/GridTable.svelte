<!-- Displays the database tables on the page using the simple table node module -->
<script>
	import { onMount } from 'svelte';
	import { SimpleTable } from '@simple-table/svelte';

	let { rows } = $props();

	let mounted = $state(false);
	onMount(() => (mounted = true));

	// Build the columns from the first row's keys
	let columns = $derived(
		Object.keys(rows[0] ?? {}).map((name) => ({
			accessor: name,
			label: name.replaceAll('_', ' '),
			width: name === 'violations' ? 18000 : 180,
			sortable: true
		}))
	);
</script>

{#if mounted}
	<SimpleTable
		{columns}
		{rows}
		height="65vh"
		theme="modern-light"
		columnResizing={true}
		enablePagination={true}
		rowsPerPage={50}
	/>
{/if}