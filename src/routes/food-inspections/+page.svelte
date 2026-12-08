<!-- Page to display the Food Inspections table whenever the Food Inspections page is chosen -->
<script>
	import TableView from '#lib/components/TableView.svelte';
	let { data } = $props();
</script>

<TableView title="Food Inspections" {...data} />