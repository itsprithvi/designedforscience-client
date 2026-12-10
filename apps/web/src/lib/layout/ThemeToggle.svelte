<script lang="ts">
	import { onMount } from 'svelte';
	import { m } from '#lib/i18n/messages.ts';
	import { theme } from '#lib/state/theme.svelte.ts';

	onMount(() => theme.init());
</script>

<button
	class="control control--icon"
	onclick={() => theme.toggle()}
	aria-label={m.theme_toggle()}
	title={m.theme_toggle()}
>
	{theme.dark ? '☀' : '☾'}
</button>
