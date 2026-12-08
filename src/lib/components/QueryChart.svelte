<!-- Code that defines the charts for the database visualisation -->
 <!-- Only appears for the SQL queries that have a chart defines in queries.js -->
<script>
	import Chart from 'chart.js/auto';

	let { chart } = $props();

	let canvas;

	// Inspection results always get the same colors; anything else uses the palette in order as backup colors
	const RESULT_COLORS = { Pass: '#16a34a', 'Pass w/ Conditions': '#f59e0b', Fail: '#dc2626', Other: '#94a3b8' };
	const PALETTE = ['#2563eb', '#0891b2', '#7c3aed', '#db2777', '#ea580c', '#65a30d', '#64748b'];
	const colorFor = (label, i) => RESULT_COLORS[label] ?? PALETTE[i % PALETTE.length];

	// Draw the chart in the browser; redraw whenever the chart data changes
	$effect(() => {
		const isPie = chart.type === 'pie' || chart.type === 'doughnut';

		const instance = new Chart(canvas, {
			type: chart.type,
			data: {
				labels: chart.labels,
				datasets: [
					{
						label: chart.title,
						data: chart.values,
						backgroundColor: isPie ? chart.labels.map(colorFor) : '#2563eb'
					}
				]
			},
			options: {
				responsive: true,
				maintainAspectRatio: false,
				plugins: {
					title: { display: true, text: chart.title, font: { size: 16 } },
					legend: { display: isPie, position: 'right' }
				},
				scales: isPie ? {} : { y: { beginAtZero: true, ticks: { precision: 0 } } }
			}
		});

		return () => instance.destroy(); // remove the old chart before drawing a new one
	});
</script>

<div class="relative h-80">
	<canvas bind:this={canvas}></canvas>
</div>