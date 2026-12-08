<!-- Homepage -->
<script lang="ts">
  // Array to hold any pages to be displayed on the homepage as cards
  const pages = [
    { name: 'Food Inspection', href: '/food-inspections' },
    { name: 'Business Owners', href: '/business-owners' },
    { name: 'Business Accounts', href: '/business-accounts' },
    { name: 'Business Licenses', href: '/business-licenses' },
    { name: 'Sources', href: '/sources' }
  ];
</script>

<div class="flex flex-1 flex-col items-center justify-center gap-6 p-50">
  <h1 class="text-4xl font-bold">BizInspect ID Chicago</h1>
  <div class="grid w-full max-w-2x1 mx-auto grid-cols-1 gap-4 sm:grid-cols-2">
    {#each pages as page}
        <a href={page.href} class="block rounded px-6 py-4 text-center text-xl font-serif text-white shadow bg-red-600 hover:bg-blue-700 {page.name === 'Sources' ? 'sm:col-span-2 sm:mx-auto sm:w-[calc(50%-0.5rem)]' : ''}">
          {page.name}
        </a>
    {/each}
  </div>
</div>