<script lang="ts">
	import type { Project } from '$lib/content';

	export let project: Project;
	export let variant: 'lead' | 'feature' | 'index' = 'feature';
</script>

<article id={project.slug} class={variant}>
	<div class="identity">
		<h3>{project.title}</h3>
		<p class="affiliation">
			{project.affiliation}
			{#if project.status}
				<span aria-hidden="true"> · </span><span class="status">{project.status}</span>
			{/if}
		</p>
	</div>

	<div class="story">
		<p class="summary">{project.summary}</p>

		{#if project.bullets?.length && (variant !== 'index' || project.bullets.length === 1)}
			<ul class="points">
				{#each project.bullets as bullet}
					<li>{bullet}</li>
				{/each}
			</ul>
		{/if}

		{#if project.methods?.length}
			<p class="methods">{project.methods.join(' · ')}</p>
		{/if}

		{#if project.links?.length}
			<div class="links">
				{#each project.links as { label, href }}
					<a class="text-link" {href}>
						{label}
						<svg viewBox="0 0 18 18" width="18" height="18" aria-hidden="true">
							<path
								d="M4.5 13.5 13 5m0 6V5H7"
								fill="none"
								stroke="currentColor"
								stroke-width="1.5"
							/>
						</svg>
					</a>
				{/each}
			</div>
		{/if}

		{#if variant === 'index' && ((project.bullets?.length ?? 0) > 1 || project.slug === 'wyoming')}
			<details>
				<summary aria-label={`Engineering details for ${project.title}`}>
					Engineering details
					<svg viewBox="0 0 16 16" width="16" height="16" fill="none" aria-hidden="true">
						<path d="M3.5 8h9M8 3.5v9" stroke="currentColor" stroke-width="1.4" />
					</svg>
				</summary>
				<div class="detail-body">
					{#if project.bullets?.length}
						<ul class="points">
							{#each project.bullets as bullet}
								<li>{bullet}</li>
							{/each}
						</ul>
					{/if}
					{#if project.slug === 'wyoming'}
						<figure class="flow">
							<span>Audio</span>
							<svg viewBox="0 0 20 16" width="20" height="16" aria-hidden="true">
								<path
									d="M2 8h15m-5-5 5 5-5 5"
									fill="none"
									stroke="currentColor"
									stroke-width="1.4"
								/>
							</svg>
							<span>Transcribe and match</span>
							<svg viewBox="0 0 20 16" width="20" height="16" aria-hidden="true">
								<path
									d="M2 8h15m-5-5 5 5-5 5"
									fill="none"
									stroke="currentColor"
									stroke-width="1.4"
								/>
							</svg>
							<span>Speaker-labeled transcript</span>
						</figure>
					{/if}
				</div>
			</details>
		{/if}
	</div>

	{#if variant === 'lead'}
		<figure class="diagram">
			<div class="pathway" aria-hidden="true">
				<svg viewBox="0 0 480 152" aria-hidden="true" fill="none">
					<path
						d="M28 37h80c52 0 74 39 130 39M28 115h80c52 0 74-39 130-39"
						stroke="var(--diagram-wire)"
						stroke-width="1.35"
						vector-effect="non-scaling-stroke"
					/>
					<path
						d="M237 76h210m-10-10 10 10-10 10"
						stroke="var(--diagram-accent)"
						stroke-width="1.35"
						vector-effect="non-scaling-stroke"
					/>
					<g fill="var(--diagram-surface)" stroke="var(--diagram-wire)" stroke-width="1.5">
						<circle cx="28" cy="37" r="4" />
						<circle cx="28" cy="115" r="4" />
					</g>
					<circle
						cx="237"
						cy="76"
						r="15"
						fill="var(--diagram-surface)"
						stroke="var(--diagram-accent)"
						stroke-width="1.4"
					/>
					<circle cx="237" cy="76" r="6" fill="var(--diagram-accent)" />
				</svg>
				<span class="sales">Sales</span>
				<span class="aftermarket">Aftermarket</span>
			</div>
			<figcaption>
				<span class="diagram-description">
					Sales and Aftermarket feed into Unified Dealer Assistant for use across dealer
					applications.
				</span>
				<span class="assistant-label" aria-hidden="true">Unified Dealer Assistant</span>
				<span class="apps-label" aria-hidden="true">Dealer applications</span>
			</figcaption>
		</figure>
	{/if}
</article>

<style>
	article {
		display: grid;
		grid-template-columns: minmax(0, 0.86fr) minmax(0, 1.14fr);
		align-items: start;
		column-gap: clamp(2rem, 6vw, 5.25rem);
		padding-block: 1.55rem 1.7rem;
		border-top: 1px solid var(--line);
	}

	article.lead {
		grid-template-columns: repeat(2, minmax(0, 1fr));
		row-gap: 0.65rem;
		padding-block: 2.15rem 2.35rem;
	}

	.lead .story {
		grid-column: 1;
		grid-row: 2;
	}

	h3 {
		font-size: clamp(1.65rem, 2.9vw, 2.22rem);
		text-wrap: pretty;
	}

	.lead h3 {
		font-size: clamp(2.25rem, 4.3vw, 3.45rem);
	}

	.affiliation {
		margin-block-start: 0.4rem;
		color: var(--muted);
		font-size: 0.89rem;
		font-weight: 630;
	}

	.status {
		color: var(--accent);
	}

	.summary {
		font-size: clamp(1rem, 1.3vw, 1.12rem);
		font-weight: 600;
		line-height: 1.42;
	}

	.points,
	.methods,
	.detail-body {
		color: var(--muted);
	}

	.points {
		display: grid;
		gap: 0.22rem;
		margin-block-start: 0.5rem;
		padding-inline-start: 1.1rem;
	}

	.points li::marker {
		color: var(--accent);
	}

	.methods {
		margin-block-start: 0.65rem;
		font-size: 0.89rem;
		font-weight: 620;
	}

	.links {
		display: flex;
		flex-wrap: wrap;
		gap: 0 1.2rem;
		margin-block-start: 0.25rem;
	}

	.links a {
		min-height: 2.75rem;
		font-size: 0.94rem;
	}

	.index {
		padding-block: 1.08rem 1.16rem;
	}

	.index h3 {
		font-size: clamp(1.16rem, 2.2vw, 1.47rem);
	}

	.index .summary {
		font-size: 1rem;
		font-weight: 500;
	}

	details {
		margin-block-start: 0.25rem;
	}

	summary {
		display: flex;
		width: fit-content;
		min-height: 2.75rem;
		align-items: center;
		gap: 0.4rem;
		color: var(--accent);
		font-size: 0.94rem;
		font-weight: 665;
		list-style: none;
	}

	summary::-webkit-details-marker {
		display: none;
	}

	summary:hover {
		text-decoration: underline;
		text-underline-offset: 0.24em;
	}

	details[open] summary svg {
		transform: rotate(45deg);
	}

	.detail-body .points {
		margin-block-start: 0;
	}

	@media (prefers-reduced-motion: no-preference) {
		summary svg {
			transition: transform 220ms var(--ease);
		}

		details[open] .detail-body {
			animation: reveal 300ms var(--ease);
		}

		@keyframes reveal {
			from {
				opacity: 0.55;
				clip-path: inset(0 0 12% 0);
			}
		}
	}

	.diagram {
		--diagram-surface: var(--tint);
		--diagram-wire: #6478c8;
		--diagram-accent: var(--accent);
		grid-column: 2;
		grid-row: 1 / 3;
		align-self: center;
		overflow: hidden;
		padding: clamp(0.65rem, 2.4vw, 1.4rem) clamp(0.8rem, 2.4vw, 1.65rem) clamp(1rem, 2.5vw, 1.65rem);
		background: var(--diagram-surface);
	}

	.pathway {
		position: relative;
	}

	.pathway svg {
		display: block;
		width: 100%;
		height: auto;
	}

	.pathway span {
		position: absolute;
		inset-inline-start: 0;
		translate: 0 calc(-100% - 0.2rem);
		color: var(--text);
		font-size: clamp(0.72rem, 1.2vw, 0.92rem);
		font-weight: 680;
		line-height: 1.15;
	}

	.sales {
		inset-block-start: 24.3%;
	}

	.aftermarket {
		inset-block-start: 75.7%;
	}

	figcaption {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 0.45rem;
		color: var(--text);
		font-size: clamp(0.72rem, 1.2vw, 0.92rem);
		font-weight: 680;
		line-height: 1.24;
	}

	.diagram-description {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}

	.assistant-label {
		grid-column: 2;
		color: var(--accent);
		text-align: center;
	}

	.apps-label {
		grid-column: 3;
		text-align: right;
	}

	.flow {
		display: grid;
		grid-template-columns: auto 1rem auto 1rem minmax(0, 1fr);
		align-items: center;
		gap: 0.35rem;
		margin-block: 0.55rem 0.15rem;
		padding-block: 0.25rem;
		font-size: 0.875rem;
		font-weight: 640;
		line-height: 1.25;
	}

	.flow svg {
		color: var(--accent);
	}

	@media (max-width: 45rem) {
		.points li {
			text-wrap: balance;
		}

		article,
		article.lead {
			grid-template-columns: 1fr;
			gap: 0.65rem;
			padding-block: 1.3rem 1.45rem;
		}

		article.index {
			gap: 0.55rem;
			padding-block: 1rem 1.12rem;
		}

		.lead .story,
		.diagram {
			grid-column: auto;
			grid-row: auto;
		}

		.diagram {
			margin-block-start: 0.5rem;
		}
	}

	@media (max-width: 35rem) {
		.lead h3 {
			font-size: clamp(1.65rem, 8.3vw, 2.25rem);
		}
	}

	@media (max-width: 23.75rem) {
		.flow {
			grid-template-columns: 1fr;
			justify-items: start;
			gap: 0.3rem;
		}

		.flow svg {
			transform: rotate(90deg);
		}
	}
</style>
