<script lang="ts">
	import { profile } from '$lib/content';
	import portrait from '$lib/images/portrait.png';
</script>

<section id="hero" aria-labelledby="hero-heading">
	<div class="wrap introduction">
		<div id="about" class="copy">
			<h1 id="hero-heading">{profile.name}</h1>
			<p class="role">{profile.title} at {profile.employer}</p>
			<ul class="summary">
				{#each profile.intro as focus}
					<li>{focus}</li>
				{/each}
			</ul>
			<a class="work-link" href="#projects">
				View work
				<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
					<path d="M10 3v13m-5-5 5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.6" />
				</svg>
			</a>
		</div>

		<div class="art">
			<svg
				class="signal"
				viewBox="0 0 760 482"
				aria-hidden="true"
				preserveAspectRatio="xMidYMid slice"
			>
				<g fill="none" stroke="var(--signal)">
					<path d="M1 114h139c82 0 97 132 177 132h442" />
					<path d="M1 141h130c82 0 97 105 177 105h451" />
					<path d="M1 168h123c80 0 97 78 178 78h457" />
					<path d="M1 195h112c81 0 102 51 185 51h461" />
					<path d="M1 220h103c85 0 109 26 192 26h463" />
					<path d="M1 323h134c82 0 93-77 177-77h447" />
					<path d="M1 350h140c82 0 93-104 178-104h440" />
					<path d="M1 377h145c83 0 95-131 179-131h434" />
				</g>
				<g fill="var(--hero)" stroke="var(--signal-node)" stroke-width="1.35">
					<circle cx="102" cy="114" r="3" />
					<circle cx="82" cy="168" r="3" />
					<circle cx="97" cy="220" r="3" />
					<circle cx="116" cy="323" r="3" />
					<circle cx="140" cy="377" r="3" />
					<circle cx="317" cy="246" r="4" />
					<circle cx="707" cy="246" r="4" />
				</g>
			</svg>
			<img src={portrait} alt="Lucas Spain" width="1000" height="790" fetchpriority="high" />
		</div>
	</div>
</section>

<style>
	section {
		--focus: var(--hero-text);
		overflow: clip;
		background: var(--hero);
		color: var(--hero-text);
	}

	section ::selection {
		background: var(--hero-text);
		color: var(--hero);
	}

	.introduction {
		display: grid;
		grid-template-columns: minmax(0, 1.18fr) minmax(0, 1fr);
		align-items: stretch;
		isolation: isolate;
		min-height: 30.5rem;
	}

	.copy {
		z-index: 1;
		align-self: center;
		padding-block: 4.2rem 4.5rem;
	}

	h1 {
		font-size: clamp(3.8rem, 7.55vw, 6rem);
		font-weight: 720;
		line-height: 0.98;
	}

	.role {
		margin-block-start: 1.15rem;
		font-size: clamp(1.1rem, 1.85vw, 1.45rem);
		font-weight: 650;
		letter-spacing: -0.015em;
		text-wrap: balance;
	}

	.summary {
		display: grid;
		gap: 0.2rem;
		max-width: 40ch;
		margin-block-start: 1.2rem;
		padding-inline-start: 1.1rem;
		font-size: clamp(1.04rem, 1.65vw, 1.31rem);
		line-height: 1.52;
		color: var(--hero-muted);
	}

	.summary li {
		text-wrap: balance;
	}

	.summary li::marker {
		color: var(--signal-node);
	}

	.work-link {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		min-height: 2.75rem;
		margin-block-start: 1.45rem;
		font-weight: 680;
		text-decoration-color: var(--signal);
	}

	.work-link:hover {
		text-decoration-color: currentColor;
	}

	.art {
		position: relative;
		inset-inline-start: -3%;
		width: calc(103% + var(--gutter));
		pointer-events: none;
	}

	.signal {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		opacity: 0.65;
	}

	img {
		position: absolute;
		inset: auto auto 0 11%;
		width: 86%;
		max-width: 40rem;
		height: auto;
		filter: grayscale(1) contrast(0.95);
	}

	@media (max-width: 62rem) {
		.introduction {
			min-height: 26rem;
		}

		img {
			width: 104%;
			inset-inline-start: 2%;
			max-width: none;
		}
	}

	@media (max-width: 45rem) {
		.introduction {
			display: block;
		}

		.copy {
			padding-block: 2.45rem 0;
		}

		h1 {
			font-size: clamp(3.05rem, 13vw, 5rem);
		}

		.role {
			margin-block-start: 0.65rem;
		}

		.summary {
			margin-block-start: 0.75rem;
		}

		.work-link {
			margin-block-start: 0.6rem;
		}

		.art {
			inset-inline-start: calc(-1 * var(--gutter));
			width: calc(100% + 2 * var(--gutter));
			height: clamp(11.75rem, 49vw, 17.5rem);
			margin-block-start: -0.5rem;
		}

		.signal {
			width: 98%;
		}

		img {
			inset-inline-start: auto;
			inset-inline-end: 2%;
			width: min(74%, 25rem);
			height: 107%;
			object-fit: contain;
			object-position: right bottom;
		}
	}
	@media (max-width: 22rem) {
		.copy {
			padding-block-start: 2.1rem;
		}

		.role {
			font-size: 1rem;
		}
	}
</style>
