<script lang="ts">
	import { onMount } from 'svelte';

	let theme = 'light';

	onMount(() => {
		theme = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
	});

	function toggleTheme() {
		theme = theme === 'light' ? 'dark' : 'light';
		document.documentElement.dataset.theme = theme;
		try {
			localStorage.setItem('theme', theme);
		} catch {
			// The current page can still switch when browser storage is blocked.
		}
	}
</script>

<button
	type="button"
	aria-label="Toggle theme"
	aria-pressed={theme === 'dark'}
	title={theme === 'light' ? 'Use dark theme' : 'Use light theme'}
	on:click={toggleTheme}
>
	<svg
		viewBox="0 0 24 24"
		width="21"
		height="21"
		fill="none"
		stroke="currentColor"
		stroke-width="1.65"
		aria-hidden="true"
	>
		{#if theme === 'light'}
			<path d="M20.6 15.1A8.7 8.7 0 0 1 8.9 3.4a8.7 8.7 0 1 0 11.7 11.7Z" />
		{:else}
			<circle cx="12" cy="12" r="4" />
			<path
				d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4"
			/>
		{/if}
	</svg>
</button>

<style>
	button {
		display: grid;
		width: 2.75rem;
		height: 2.75rem;
		place-items: center;
		padding: 0;
		border: 1px solid var(--line);
		border-radius: 50%;
		background: var(--paper);
	}

	button:hover {
		background: var(--tint);
		color: var(--accent);
	}
</style>
