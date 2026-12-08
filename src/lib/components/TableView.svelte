<!-- Code to display the Table, visualization, title, sql button dropdown, and search box -->
<script>
	import GridTable from './GridTable.svelte';
	import QueryMenu from './QueryMenu.svelte';
	import SearchBox from './SearchBox.svelte';
	import QueryChart from './QueryChart.svelte'

	let { title, rows, total, queries = [], current = '', input = null, value = '', waiting = false, showing = '', chart = null } = $props();
</script>

<div class="mx-auto w-full max-w-7xl p-8">
	<div class="flex flex-wrap items-center justify-between gap-4">
		<h1 class="text-3xl font-bold">{title}</h1>

		<div class="flex flex-wrap items-center gap-2">
			{#if input}
				<SearchBox {current} {input} {value} />
			{/if}
			{#if queries.length}
				<QueryMenu {queries} {current} />
			{/if}
		</div>
	</div>

	<!-- Search query chosen, but nothing typed, then show the normal SELECT * query for that page to allow the user to still see data -->
	{#if waiting && showing}
		<p class="mt-2 text-sm text-gray-500">
			Showing <span class="font-medium text-gray-700">{showing}</span> until you search.
			Enter a {input.label.toLowerCase()} and press Search.
		</p>
	{/if}

	<!-- When query finds more rows than were sent, then display the amount of rows shown on the current table out of the total -->
	{#if total > rows.length}
		<p class="mt-1 text-sm text-gray-500">
			Showing {rows.length.toLocaleString()} of {total.toLocaleString()} rows.
		</p>
	{/if}

	<div class="mt-6">
		{#if rows.length}
			{#key `${current}|${value}`}
				<GridTable {rows} />
			{/key}
		{:else if waiting}
			<p class="text-gray-500">Enter a {input.label.toLowerCase()} and press Search.</p>
		{:else}
			<p class="text-gray-500">No rows match.</p>
		{/if}
	</div>
</div>

{#if chart && chart.values.length}
	<section class="mt-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
		<QueryChart {chart} />
	</section>
{/if}