<!-- Code for the search box that appears when using an SQL  -->
<script>
	let { current, input, value } = $props();
</script>

<form method="GET" role="search" class="flex items-center gap-2">
	<input type="hidden" name="q" value={current} />

	<label for="query-value" class="sr-only">{input.label}</label>
	<input
		id="query-value"
		name="v"
		type="search"
		{value}
		required
		placeholder={input.placeholder ?? input.label}
		class="w-64 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
	/>

	<button class="rounded-lg border border-blue-600 px-4 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-50">
		Search
	</button>
</form>