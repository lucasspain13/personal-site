<script lang="ts">
	import { education, experience } from '$lib/content';
</script>

<section id="experience" class="section" aria-labelledby="experience-heading">
	<div class="wrap experience">
		<div class="experience-intro">
			<h2 id="experience-heading">Experience</h2>
			<dl>
				<div id="skills">
					<dt>Current work</dt>
					<dd>FastMCP, service integration, and agent deployment</dd>
				</div>
				<div>
					<dt>Education</dt>
					<dd>{education.title}<br />{education.institution}, {education.year}</dd>
				</div>
			</dl>
		</div>

		<ol>
			{#each experience as role (role.period)}
				<li>
					<p class="period">{role.period}</p>
					<h3>{role.title}</h3>
					<p class="organization">{role.organization}</p>
					<ul class="description">
						{#each role.bullets as bullet}
							<li>{bullet}</li>
						{/each}
					</ul>
				</li>
			{/each}
		</ol>
	</div>
</section>

<style>
	section {
		background: var(--tint);
	}

	.experience {
		display: grid;
		grid-template-columns: minmax(0, 0.72fr) minmax(0, 1.42fr);
		align-items: start;
		gap: 2.25rem clamp(3rem, 9vw, 9rem);
	}

	.experience-intro {
		display: grid;
		gap: 1.5rem;
	}

	dl,
	dd {
		margin: 0;
	}

	dl {
		display: grid;
		gap: 1.15rem;
	}

	dt {
		font-weight: 720;
	}

	dd,
	.description,
	.period {
		color: var(--muted);
	}

	ol {
		padding: 0;
		list-style: none;
	}

	ol > li {
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto;
		column-gap: 0.75rem;
		padding-block: 1.35rem 1.65rem;
		border-top: 1px solid var(--line);
	}

	ol > li:last-child {
		border-bottom: 1px solid var(--line);
	}

	h3 {
		grid-column: 1;
		grid-row: 1;
		align-self: center;
		font-size: clamp(1.4rem, 2.55vw, 1.94rem);
	}

	.period {
		grid-column: 2;
		grid-row: 1;
		align-self: center;
		font-size: 0.9rem;
		font-variant-numeric: tabular-nums;
		white-space: nowrap;
	}

	.organization {
		margin-block-start: 0.4rem;
		font-weight: 670;
	}

	.description {
		display: grid;
		grid-column: 1 / -1;
		gap: 0.18rem;
		margin-block-start: 0.5rem;
		padding-inline-start: 1.1rem;
	}

	.description li::marker {
		color: var(--accent);
	}

	@media (max-width: 52rem) {
		.experience {
			grid-template-columns: 1fr;
		}

		dl {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	@media (max-width: 31rem) {
		dl,
		ol > li {
			grid-template-columns: 1fr;
		}

		h3 {
			grid-row: auto;
			margin-block-start: 0.35rem;
		}

		.period {
			grid-column: 1;
		}
	}
</style>
