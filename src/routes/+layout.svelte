<!-- Base svelte page wrapper code -->
<script>
	import './layout.css';
	import Navbar from '../lib/components/navbar.svelte';
  import '@simple-table/svelte/styles.css'

	let { children } = $props();
</script>

<!-- Defines what is seen in the actual tab at the top of the web browser -->
<svelte:head>
	<title>BizInspect ID Chicago</title>
</svelte:head>

<div class="flex min-h-screen flex-col bg-white">
  <Navbar />
  <main class="flex flex-1 flex-col">
    {@render children()}
  </main>
</div>
