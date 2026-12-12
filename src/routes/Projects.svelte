<script lang="ts">
	import ProjectStory from '$lib/components/ProjectStory.svelte';
	import { categories, projects } from '$lib/content';

	let activeFilter = 'All';
	const filters = ['All', ...categories];

	$: filteredProjects =
		activeFilter === 'All'
			? projects
			: projects.filter(({ category }) => category === activeFilter);
	$: lead = filteredProjects.find(({ slug }) => slug === 'dealer-ai');
	$: features = filteredProjects.filter(({ featured, slug }) => featured && slug !== 'dealer-ai');
	$: archive = filteredProjects.filter(({ featured }) => !featured);
</script>

<section id="projects" class="section" aria-labelledby="work-heading">
	<div class="wrap">
		<div class="section-top" id="highlights">
			<h2 id="work-heading">Selected work</h2>
			<div class="filters" role="group" aria-label="Filter projects by category">
				{#each filters as category}
					<button
						type="button"
						aria-pressed={activeFilter === category}
						data-testid="filter-{category}"
						on:click={() => (activeFilter = category)}
					>
						{category}
					</button>
				{/each}
			</div>
		</div>

		<p class="result-count" class:filtered={activeFilter !== 'All'} role="status">
			{#if activeFilter !== 'All'}
				{filteredProjects.length}
				{filteredProjects.length === 1 ? 'project' : 'projects'} in {activeFilter}
			{/if}
		</p>

		{#if lead}<ProjectStory project={lead} lead />{/if}

		{#if features.length}
			<div class="features" class:single={features.length === 1}>
				{#each features as project (project.slug)}
					<ProjectStory {project} />
				{/each}
			</div>
		{/if}

		{#if archive.length}
			<div class="archive">
				{#if lead || features.length}
					<h3>More projects</h3>
				{/if}

				{#each archive as project (project.slug)}
					<details class="archive-row">
						<summary>
							<span class="archive-title">{project.title}</span>
							<span class="archive-affiliation">{project.affiliation}</span>
							<svg viewBox="0 0 20 20" width="20" height="20" fill="none" aria-hidden="true">
								<path d="M4 10h12m-6-6v12" stroke="currentColor" stroke-width="1.45" />
							</svg>
						</summary>
						<div class="detail-body">
							<p>{project.summary}</p>
							{#each project.details ?? [] as detail}
								<p>{detail}</p>
							{/each}
							{#if project.methods?.length}
								<p class="methods">{project.methods.join(' / ')}</p>
							{/if}
							{#each project.links ?? [] as { href, label }}
								<a class="text-link" {href}>{label}</a>
							{/each}
						</div>
					</details>
				{/each}
			</div>
		{/if}
	</div>
</section>

<style>
	section {
		padding-block-start: clamp(2.5rem, 5.2vw, 4.5rem);
	}

	.section-top {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		justify-content: space-between;
		gap: 1rem 2rem;
		margin-block-end: 1.25rem;
	}

	.filters {
		display: flex;
		flex-wrap: wrap;
		gap: 0.25rem;
	}

	button {
		min-height: 2.75rem;
		padding: 0.4rem 0.75rem;
		border: 0;
		border-radius: 0.2rem;
		background: transparent;
		color: var(--muted);
		font-size: 0.92rem;
		font-weight: 650;
	}

	button:hover {
		background: var(--tint);
		color: var(--accent);
	}

	button[aria-pressed='true'] {
		background: var(--accent);
		color: var(--on-accent);
	}

	.result-count {
		color: var(--muted);
		font-size: 0.95rem;
	}

	.result-count.filtered {
		margin-block-end: 1rem;
	}

	.features {
		display: grid;
		grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.15fr);
		gap: 0 clamp(2rem, 5.4vw, 4.8rem);
		border-top: 1px solid var(--line);
	}

	.features.single {
		grid-template-columns: minmax(0, 1fr);
	}

	.archive {
		margin-block-start: 2.1rem;
	}

	.result-count.filtered + .archive {
		margin-block-start: 0;
	}

	.archive h3 {
		margin-block-end: 0.9rem;
		font-size: 1.35rem;
		letter-spacing: -0.02em;
	}

	.archive-row {
		border-top: 1px solid var(--line);
	}

	.archive-row:last-child {
		border-bottom: 1px solid var(--line);
	}

	.archive-row summary {
		display: grid;
		grid-template-columns: minmax(0, 1fr) 8rem 1.25rem;
		gap: 0.85rem;
		align-items: center;
		min-height: 3.65rem;
		padding-block: 0.5rem;
		list-style: none;
	}

	.archive-row summary::-webkit-details-marker {
		display: none;
	}

	.archive-row summary:hover .archive-title {
		color: var(--accent);
		text-decoration: underline;
		text-underline-offset: 0.24em;
	}

	.archive-row svg {
		color: var(--accent);
	}

	.archive-row[open] svg {
		transform: rotate(45deg);
	}

	.archive-title {
		font-size: clamp(1.04rem, 2.15vw, 1.29rem);
		font-weight: 700;
		line-height: 1.22;
		letter-spacing: -0.015em;
	}

	.archive-affiliation {
		color: var(--muted);
		font-size: 0.88rem;
	}

	.detail-body {
		display: grid;
		gap: 0.55rem;
		padding-block: 0.1rem 1.25rem;
		color: var(--muted);
	}

	.methods {
		font-size: 0.875rem;
		font-weight: 640;
	}

	@media (prefers-reduced-motion: no-preference) {
		.archive-row svg {
			transition: transform 220ms var(--ease);
		}

		.archive-row[open] .detail-body {
			animation: reveal 300ms var(--ease);
		}

		@keyframes reveal {
			from {
				opacity: 0.55;
				clip-path: inset(0 0 12% 0);
			}
		}
	}

	@media (max-width: 45rem) {
		.features {
			grid-template-columns: 1fr;
		}

		.features > :global(article + article) {
			border-top: 1px solid var(--line);
		}
	}

	@media (max-width: 40rem) {
		.section-top {
			gap: 0.65rem;
			margin-block-end: 0.8rem;
		}

		.filters {
			gap: 0.17rem;
		}

		button {
			padding-inline: 0.53rem;
			font-size: 0.828rem;
		}

		.archive-row summary {
			grid-template-columns: minmax(0, 1fr) 5.85rem 1.25rem;
			gap: 0.5rem;
		}

		.archive-affiliation {
			font-size: 0.79rem;
		}
	}
	@media (max-width: 23.75rem) {
		.filters {
			display: grid;
			grid-template-columns: auto auto;
			gap: 0 0.5rem;
			justify-items: start;
		}
	}
</style>
