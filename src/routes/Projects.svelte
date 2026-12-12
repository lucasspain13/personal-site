<script lang="ts">
	import ProjectStory from '$lib/components/ProjectStory.svelte';
	import { categories, projects } from '$lib/content';

	let activeFilter = 'All';
	const filters = ['All', ...categories];

	$: filteredProjects =
		activeFilter === 'All'
			? projects
			: projects.filter(({ category }) => category === activeFilter);
	$: featured = filteredProjects.filter(({ featured }) => featured);
	$: index = filteredProjects.filter(({ featured }) => !featured);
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

		{#each featured as project (project.slug)}
			<ProjectStory {project} variant={project.slug === 'dealer-ai' ? 'lead' : 'feature'} />
		{/each}

		{#if index.length}
			<div class="index" class:after-featured={featured.length > 0}>
				{#if featured.length}<h3>More projects</h3>{/if}

				{#each index as project (project.slug)}
					<ProjectStory {project} variant="index" />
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

	.index {
		border-bottom: 1px solid var(--line);
	}

	.index.after-featured {
		margin-block-start: 2.1rem;
	}

	.index h3 {
		margin-block-end: 0.9rem;
		font-size: 1.35rem;
		letter-spacing: -0.02em;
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
