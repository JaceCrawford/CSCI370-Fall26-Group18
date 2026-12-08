<!-- Code for the dropdown that shows up when selecting a new SQL query from the list -->
<script>
	let { queries, current } = $props();

	let open = $state(false);
	let currentLabel = $derived(queries.find((q) => q.id === current)?.label ?? 'Queries');
</script>

<!-- Close the dropdown menu whenever the escape key is clicked -->
<svelte:window onkeydown={(e) => e.key === 'Escape' && (open = false)} />

<details class="relative" bind:open>
	<summary 
		class="flex cursor-pointer list-none items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-blue-700 [&::-webkit-details-marker]:hidden">
		{currentLabel}
		<span aria-hidden="true">▾</span>
	</summary>

	<ul class="absolute right-0 z-20 mt-2 w-80 overflow-hidden rounded-lg border border-gray-200 bg-white py-1 shadow-lg">
		<!-- Styling and HTML code to display each SQL query -->
		{#each queries as q}
			<li>
				<a
					href="?q={q.id}"
					onclick={() => (open = false)}
					class="block px-4 py-2 text-sm hover:bg-gray-100 {q.id === current ? 'bg-blue-50 font-semibold text-blue-700' : 'text-gray-800'}">
					{q.label}
				</a>
			</li>
		{/each}
	</ul>
</details>