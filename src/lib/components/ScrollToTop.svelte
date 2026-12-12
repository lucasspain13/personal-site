<script lang="ts">
	let scrollY = 0;

	function scrollToTop() {
		window.scrollTo({ top: 0 });
	}
</script>

<svelte:window bind:scrollY />

{#if scrollY > 300}
	<button type="button" on:click={scrollToTop} aria-label="Scroll to top" title="Scroll to top">
		<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
			<path d="M10 17V4m-5 5 5-5 5 5" fill="none" stroke="currentColor" stroke-width="1.6" />
		</svg>
	</button>
{/if}

<style>
	button {
		position: fixed;
		z-index: 5;
		inset: auto max(0.75rem, env(safe-area-inset-right)) max(0.75rem, env(safe-area-inset-bottom))
			auto;
		display: grid;
		width: 2.75rem;
		height: 2.75rem;
		place-items: center;
		padding: 0;
		border: 1px solid var(--line);
		border-radius: 50%;
		background: var(--paper);
		color: var(--accent);
	}

	button:hover {
		background: var(--tint);
	}
	@media (max-width: 40rem) {
		button {
			display: none;
		}
	}
</style>
