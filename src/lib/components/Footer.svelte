<script lang="ts">
	import { profile } from '$lib/content';

	const year = new Date().getFullYear();
</script>

<footer>
	<div class="wrap">
		<p>© {year} {profile.name}</p>
		<nav aria-label="Elsewhere">
			<a href={profile.github}>GitHub</a>
			<a href={profile.linkedin}>LinkedIn</a>
			<a href={`${profile.github}/personal-site`}>Site source</a>
			<a href="#hero" class="mobile-top">Back to top</a>
		</nav>
	</div>
</footer>

<style>
	footer {
		padding-block: 1.25rem;
		border-top: 1px solid var(--line);
		color: var(--muted);
		font-size: 0.94rem;
	}

	.wrap,
	nav {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
	}

	.wrap {
		justify-content: space-between;
		gap: 0.25rem 1.5rem;
	}

	nav {
		gap: 0 1.1rem;
	}

	a {
		display: flex;
		align-items: center;
		min-height: 2.75rem;
		text-decoration-color: var(--field-border);
	}

	a:hover {
		color: var(--accent);
	}
	.mobile-top {
		display: none;
	}

	@media (max-width: 40rem) {
		.mobile-top {
			display: flex;
		}
	}
</style>
