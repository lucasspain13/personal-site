<script lang="ts">
	import { clickAway } from '$lib/actions/clickAway';
	import ThemeToggle from '$lib/components/ThemeToggle.svelte';

	let isOpen = false;
	let menuButton: HTMLButtonElement;

	const links = [
		{ href: '#projects', name: 'Work' },
		{ href: '#experience', name: 'Experience' },
		{ href: '#contact', name: 'Contact' }
	];

	function closeMenu() {
		isOpen = false;
	}

	function handleKeydown(event: KeyboardEvent) {
		if (isOpen && event.key === 'Escape') {
			closeMenu();
			menuButton.focus();
		}
	}
</script>

<svelte:window on:keydown={handleKeydown} />

<header>
	<nav class="wrap masthead" aria-label="Main navigation" use:clickAway={closeMenu}>
		<a href="#hero" class="brand" on:click={closeMenu}>
			<svg viewBox="0 0 40 40" aria-hidden="true" width="40" height="40">
				<rect width="40" height="40" rx="3" fill="currentColor" />
				<path
					d="M10.5 11v18h8m10.5-16.2c-1.2-1.2-2.8-1.8-4.4-1.8-2.8 0-4.6 1.6-4.6 4 0 2.2 1.4 3.4 4.8 4.5 3.2 1 4.7 2.3 4.7 4.9 0 2.8-2.1 4.6-5.2 4.6-1.7 0-3.2-.5-4.5-1.6"
					fill="none"
					stroke="var(--on-accent)"
					stroke-width="2.3"
				/>
			</svg>
			<span>Lucas Spain</span>
		</a>

		<div class="nav-right">
			<button
				bind:this={menuButton}
				type="button"
				class="menu-toggle"
				aria-label="Toggle navigation menu"
				aria-controls="site-links"
				aria-expanded={isOpen}
				on:click={() => (isOpen = !isOpen)}
			>
				{isOpen ? 'Close' : 'Menu'}
				<svg viewBox="0 0 18 18" aria-hidden="true" width="18" height="18">
					<path
						d={isOpen ? 'M4 4l10 10M14 4 4 14' : 'M3 6h12M3 12h12'}
						fill="none"
						stroke="currentColor"
						stroke-width="1.5"
					/>
				</svg>
			</button>

			<ul id="site-links" class:open={isOpen}>
				{#each links as link}
					<li><a href={link.href} on:click={closeMenu}>{link.name}</a></li>
				{/each}
			</ul>

			<ThemeToggle />
		</div>
	</nav>
</header>

<style>
	header {
		position: sticky;
		inset-block-start: 0;
		z-index: 10;
		background: var(--paper);
		border-bottom: 1px solid var(--line);
	}

	.masthead {
		display: flex;
		min-height: 4.5rem;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
	}

	.brand {
		display: inline-flex;
		align-items: center;
		gap: 0.65rem;
		white-space: nowrap;
		font-size: 1.08rem;
		font-weight: 760;
		text-decoration: none;
		letter-spacing: -0.018em;
	}

	.brand svg {
		width: 2rem;
		height: 2rem;
		color: var(--accent);
		flex: none;
	}

	.brand:hover span {
		color: var(--accent);
	}

	.nav-right,
	ul {
		display: flex;
		align-items: center;
	}

	.nav-right {
		gap: clamp(1rem, 3vw, 2.15rem);
	}

	ul {
		gap: clamp(1.125rem, 2.6vw, 2.375rem);
		list-style: none;
		padding: 0;
	}

	li a,
	.menu-toggle {
		font-size: 0.97rem;
		font-weight: 650;
	}

	li a {
		display: flex;
		align-items: center;
		min-height: 2.75rem;
		text-decoration: none;
	}

	li a:hover {
		color: var(--accent);
		text-decoration: underline;
	}

	.menu-toggle {
		display: none;
		color: var(--text);
	}

	@media (max-width: 40rem) {
		.masthead {
			min-height: 4rem;
		}

		.nav-right {
			gap: 0.5rem;
		}

		.menu-toggle {
			display: inline-flex;
			align-items: center;
			gap: 0.35rem;
			min-height: 2.75rem;
			padding: 0 0.35rem;
			border: 0;
			background: transparent;
		}

		ul {
			display: none;
			position: absolute;
			inset: 100% 0 auto;
			padding: 0.5rem var(--gutter) 0.9rem;
			border-bottom: 1px solid var(--line);
			background: var(--paper);
		}

		ul.open {
			display: block;
		}

		li + li {
			border-top: 1px solid var(--line);
		}
	}
</style>
