<script lang="ts">
	import type { Project } from '$lib/content';

	export let project: Project;
	export let lead = false;
</script>

<article class:lead>
	<div class="story">
		<h3>{project.title}</h3>
		<p class="affiliation">{project.affiliation}</p>
		<p class="summary">{project.summary}</p>

		{#if lead && project.details?.length}
			<details>
				<summary aria-label={`Engineering details for ${project.title}`}>
					Engineering details
					<svg viewBox="0 0 16 16" width="16" height="16" fill="none" aria-hidden="true">
						<path d="M3.5 8h9M8 3.5v9" stroke="currentColor" stroke-width="1.4" />
					</svg>
				</summary>
				<div class="detail-body">
					{#each project.details as paragraph}
						<p>{paragraph}</p>
					{/each}
				</div>
			</details>
		{:else}
			{#each project.details ?? [] as paragraph}
				<p class="secondary-detail">{paragraph}</p>
			{/each}
			{#if project.slug === 'wyoming'}
				<figure class="flow">
					<span>Audio</span>
					<svg viewBox="0 0 20 16" width="20" height="16" aria-hidden="true">
						<path d="M2 8h15m-5-5 5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.4" />
					</svg>
					<span>Transcribe and match</span>
					<svg viewBox="0 0 20 16" width="20" height="16" aria-hidden="true">
						<path d="M2 8h15m-5-5 5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.4" />
					</svg>
					<span>Speaker-labeled transcript</span>
				</figure>
			{/if}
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
	</div>

	{#if lead}
		<figure class="diagram">
			<svg viewBox="0 0 480 184" aria-hidden="true" role="presentation" fill="none">
				<path
					d="M28 32h74c52 0 72 60 135 60M28 72h83c40 0 65 20 126 20M28 112h83c40 0 65-20 126-20M28 152h74c52 0 72-60 135-60"
					stroke="var(--diagram-wire)"
					stroke-width="1.2"
					vector-effect="non-scaling-stroke"
				/>
				<path
					d="M237 92c66 0 78-50 134-50h82m-216 50h216M237 92c66 0 78 50 134 50h82"
					stroke="var(--diagram-accent)"
					stroke-width="1.35"
					vector-effect="non-scaling-stroke"
				/>
				<path
					class="trace"
					d="M237 92c66 0 78-50 134-50h82m-216 50h216M237 92c66 0 78 50 134 50h82"
					pathLength="100"
					stroke="var(--diagram-accent)"
					stroke-width="2.5"
					vector-effect="non-scaling-stroke"
				/>

				<g fill="var(--diagram-surface)" stroke="var(--diagram-wire)" stroke-width="1.5">
					<circle cx="28" cy="32" r="4" />
					<circle cx="28" cy="72" r="4" />
					<circle cx="28" cy="112" r="4" />
					<circle cx="28" cy="152" r="4" />
				</g>
				<g fill="var(--diagram-surface)" stroke="var(--diagram-accent)" stroke-width="1.5">
					<circle cx="453" cy="42" r="4" />
					<circle cx="453" cy="92" r="4" />
					<circle cx="453" cy="142" r="4" />
				</g>
				<circle
					cx="237"
					cy="92"
					r="15"
					fill="var(--diagram-surface)"
					stroke="var(--diagram-accent)"
					stroke-width="1.4"
				/>
				<circle cx="237" cy="92" r="6" fill="var(--diagram-accent)" />
			</svg>
			<figcaption>
				<span>Multiple agents</span>
				<span>One assistant</span>
				<span>Dealer applications</span>
			</figcaption>
		</figure>
	{/if}
</article>

<style>
	article {
		padding-block: 1.5rem 1.25rem;
	}

	article.lead {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
		align-items: start;
		gap: clamp(1.5rem, 5.4vw, 4.8rem);
		padding-block: 2.15rem 2.35rem;
		border-top: 1px solid var(--line);
	}

	.affiliation {
		margin-block-start: 0.65rem;
		color: var(--muted);
		font-size: 0.89rem;
		font-weight: 630;
	}

	h3 {
		font-size: clamp(1.65rem, 2.9vw, 2.22rem);
		text-wrap: balance;
	}

	.lead h3 {
		font-size: clamp(2.25rem, 4.3vw, 3.45rem);
	}

	.summary {
		margin-block-start: 0.65rem;
		color: var(--muted);
		font-size: clamp(1rem, 1.2vw, 1.1rem);
	}

	.secondary-detail {
		margin-block-start: 0.5rem;
		color: var(--muted);
	}

	details {
		margin-block-start: 0.55rem;
	}

	summary {
		display: flex;
		width: fit-content;
		min-height: 2.75rem;
		align-items: center;
		gap: 0.4rem;
		color: var(--accent);
		font-weight: 675;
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

	.detail-body {
		max-width: 68ch;
		padding-block: 0.1rem 0.4rem;
		color: var(--muted);
	}

	.detail-body p + p {
		margin-block-start: 0.65rem;
	}

	.trace {
		opacity: 0;
	}

	@media (prefers-reduced-motion: no-preference) {
		article:has(details[open]) .trace {
			animation: follow-signal 620ms var(--ease);
		}

		@keyframes follow-signal {
			from {
				opacity: 0.85;
				stroke-dasharray: 7 100;
			}

			to {
				opacity: 0;
				stroke-dasharray: 100 0;
			}
		}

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

	.links {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem 1.25rem;
		margin-block-start: 0.5rem;
	}

	.links a {
		min-height: 2.125rem;
	}

	.diagram {
		--diagram-surface: var(--tint);
		--diagram-wire: #6478c8;
		--diagram-accent: var(--accent);
		overflow: hidden;
		padding: clamp(0.65rem, 2.4vw, 1.4rem) clamp(0.8rem, 2.4vw, 1.65rem) clamp(1rem, 2.5vw, 1.65rem);
		background: var(--diagram-surface);
	}

	.diagram > svg {
		display: block;
		width: 100%;
		height: auto;
	}

	figcaption {
		display: grid;
		grid-template-columns: 1fr 1fr 1fr;
		gap: 0.2rem;
		color: var(--text);
		font-size: clamp(0.7rem, 1.25vw, 0.92rem);
		font-weight: 680;
		line-height: 1.25;
	}

	figcaption span:nth-child(2) {
		justify-self: center;
		color: var(--accent);
	}

	figcaption span:last-child {
		justify-self: end;
		text-align: right;
	}

	.flow {
		display: grid;
		grid-template-columns: auto 1rem auto 1rem minmax(0, 1fr);
		align-items: center;
		gap: 0.35rem;
		margin-block: 0.8rem 0.3rem;
		padding-block: 0.35rem;
		font-size: 0.875rem;
		font-weight: 640;
		line-height: 1.25;
	}

	.flow svg {
		flex: none;
		color: var(--accent);
	}

	@media (max-width: 45rem) {
		article.lead {
			grid-template-columns: 1fr;
			gap: 1.25rem;
			padding-block: 1.45rem 1.65rem;
		}
	}

	@media (max-width: 35rem) {
		.lead h3 {
			font-size: clamp(1.65rem, 8.3vw, 2.25rem);
			text-wrap: pretty;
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
