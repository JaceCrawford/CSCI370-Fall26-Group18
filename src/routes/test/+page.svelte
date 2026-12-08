<!-- Not currently used in app, just for testing. -->

<script>
  // import Button from '../../lib/components/button.svelte';

  let changeSpan = $state(false);
  let count = $state(0);
</script>

<main class="mx-auto pb-10">
  <div class="flex flex-col">
    <div class="items-center p-20">
      <h1 class="font-bold text-5xl text-red-500 text-center">This is a test</h1>
    </div>
    <div class="rounded grid grid-cols-2 gap-10 bg-gray-400 p-20">
      <div class="grid p-10 items-center bg-sky-50 col-span-1">
        <h3 class="text-center font-bold font-mono">This is a card</h3>
        <div>
          <button type="button" class="text-center">Hello</button>
        </div>
      </div>
      <div class="grid p-10 items-center bg-sky-50 col-span-1">
        <h3 class="text-center">This is another card</h3>
      </div>
      <div class="grid p-10 bg-sky-50 col-span-2 items-center">
        <h3 class="text-center">This is another card</h3>
      </div>
      <div class="grid items-center p-10 bg-red-600" class:col-span-2={changeSpan}>
        <h3 class="text-center">This is a card</h3>
      </div>
      <div class="grid col-span-2 w-60">
        <button type="button" class="bg-orange-400 p-2 center m-2 rounded-2xl outline-yellow-500 col-span-2" onclick={() => (changeSpan = !changeSpan, count++)}>
          {changeSpan ?  'Shorten the card' : 'Widen the the card'} Count: {count}
        </button>
      </div>
    </div>
  </div>
</main>