<script>
	import Footer from '$lib/components/Footer.svelte';
	import ScrollToTop from '$lib/components/ScrollToTop.svelte';
	import '../app.css';
	import Header from './Header.svelte';
</script>

<a href="#main" class="skip-link">Skip to content</a>
<Header />
<main id="main" tabindex="-1">
	<slot />
</main>
<Footer />
<ScrollToTop />

<style>
	.skip-link {
		position: fixed;
		z-index: 20;
		top: 0.75rem;
		left: var(--gutter);
		padding: 0.55rem 1rem;
		transform: translateY(-200%);
		background: var(--paper);
		color: var(--text);
		font-weight: 650;
	}

	.skip-link:focus {
		transform: none;
	}
</style>
