<!-- Page to display the Business Accounts Table when it is clicked -->
<script>
	import TableView from '#lib/components/TableView.svelte';
	let { data } = $props();
</script>

<TableView title="Business Accounts" {...data} />