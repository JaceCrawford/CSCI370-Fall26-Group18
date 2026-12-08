<!-- Page to display the Business Licenses page whenever it is clicked -->
<script>
	import TableView from '#lib/components/TableView.svelte';
	let { data } = $props();
</script>

<TableView title="Business Licenses" {...data} />