<!-- Code for the navigation bar that exists at the top of every page. -->
<script>
  import { page } from '$app/state';

  // Array to hold all the pages to be shown in the navbar
  const links = [
    { name: 'Food Inspection', href: '/food-inspections' },
    { name: 'Business Owners', href: '/business-owners' },
    { name: 'Business Accounts', href: '/business-accounts' },
    { name: 'Business Licenses', href: '/business-licenses' },
    { name: 'Sources', href: '/sources' }
  ];
</script>

<!-- Styling for the navbar -->
<nav class="sticky top-0 z-10 text-white bg-slate-500">
  <div class="mx-auto flex max-w-7x1 flex-wrap items-center gap-x-6 gap-y-2 px-8 py-3">
    <a href="/" class="p-8 text-4xl font-bold text-white">BizInspect ID Chicago</a>
    <div class="flex flex-wrap gap-3 text-m">
      <!-- HTML and styling to show each link as a card -->
      {#each links as link}
        <div class="bg-red-600 rounded-lg shadow-xs">
          <a href={link.href} class="px-3 py-1 font text-lg hover:bg-blue-600 hover:rounded">{link.name}</a>
        </div>
      {/each}
    </div>
  </div>
</nav>