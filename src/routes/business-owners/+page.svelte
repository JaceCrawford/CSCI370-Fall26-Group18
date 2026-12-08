<!-- Page to display the Business Owners table when the business owners page is clicked -->
<script>
	import TableView from '#lib/components/TableView.svelte';
	let { data } = $props();
</script>

<TableView title="Business Owners" {...data} />