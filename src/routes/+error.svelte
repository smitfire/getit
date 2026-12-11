<script lang="ts">
	import { page } from "$app/state";

	const dev = import.meta.env.DEV;
</script>

<section class="flex flex-1 flex-col items-center justify-center">
	<h1 class="text-red-700 text-2xl">{page.error?.message ?? "Error"}</h1>
	<h2 class="mt-1 text-red-700 text-lg">{page.status}</h2>
</section>

{#if dev && page.error?.message}
	<pre>{page.error.message}</pre>
{/if}
