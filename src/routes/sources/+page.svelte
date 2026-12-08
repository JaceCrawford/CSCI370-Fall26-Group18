<script>
  // An array to hold the csv dataset sources
  const sources = [
    {
      name: 'Food Inspections',
      publisher: 'City of Chicago Data Portal',
      description: 'Health inspections of restaurants and other food establishments.',
      url: 'https://data.cityofchicago.org/Health-Human-Services/Food-Inspections/4ijn-s7e5/about_data',
    },
    {
      name: 'Business Licenses',
      publisher: 'City of Chicago Data Portal',
      description: 'Licenses issued to businesses operating in Chicago.',
      url: 'https://data.cityofchicago.org/Community-Economic-Development/Business-Licenses/r5kz-chrr/about_data',
    },
    {
      name: 'Business Owners',
      publisher: 'City of Chicago Data Portal',
      description: 'Owners and officers listed on business accounts.',
      url: 'https://data.cityofchicago.org/Community-Economic-Development/Business-Owners/ezma-pppn/about_data',
    },
  ];
</script>

<!-- Code that takes each source and displays it as a separate clickable card -->
<main class="mx-auto max-w-10xl p-8">
  <h1 class="text-3xl font-bold">Sources</h1>
  <p class="mt-1 text-gray-500">The datasets this app's database was built from.</p>

  <div class="mt-6 grid-cols-1 gap-4 sm:grid-cols-2">
    {#each sources as source}
      <a
        href={source.url}
        target="_blank"
        rel="noopener noreferrer"
        class="group block rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-600 hover:shadow-md"
      >
        <p class="text-xs font-semibold uppercase tracking-wide text-gray-500">{source.publisher}</p>
        <h2 class="mt-1 text-lg font-semibold group-hover:text-blue-600">{source.name}</h2>
        <p class="mt-2 text-sm text-gray-600">{source.description}</p>
        <p class="mt-4 truncate text-sm text-blue-600 group-hover:underline">
          {source.url.replace(/^https?:\/\//, '')} ↗
        </p>
      </a>
    {/each}
  </div>
</main>