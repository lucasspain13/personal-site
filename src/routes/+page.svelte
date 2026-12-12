<script lang="ts">
	import { education, profile } from '$lib/content';
	import Contact from './Contact.svelte';
	import Experience from './Experience.svelte';
	import Hero from './Hero.svelte';
	import Projects from './Projects.svelte';

	const title = `${profile.name} | ${profile.title}`;
	const description = `${profile.name} is a ${profile.title} at ${profile.employer} working on Unified Dealer Assistant, FastMCP integrations, and infrastructure for deploying AI agents.`;
	const url = 'https://lucas-spain.com/';
	const portrait = `${url}images/portrait.png`;
	const person = {
		'@context': 'https://schema.org',
		'@type': 'Person',
		name: profile.name,
		url,
		image: portrait,
		jobTitle: profile.title,
		worksFor: {
			'@type': 'Organization',
			name: profile.employer
		},
		alumniOf: {
			'@type': 'CollegeOrUniversity',
			name: education.institution
		},
		sameAs: [profile.github, profile.linkedin],
		knowsAbout: ['Software engineering', 'FastMCP', 'AI enablement', 'Agent deployment']
	};
	const structuredData =
		`<script type="application/ld+json">${JSON.stringify(person).replaceAll('<', '\\u003c')}<` +
		'/script>';
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<meta name="author" content={profile.name} />
	<meta name="robots" content="index, follow" />

	<link rel="canonical" href={url} />

	<meta property="og:type" content="website" />
	<meta property="og:url" content={url} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:image" content={portrait} />
	<meta property="og:image:alt" content={profile.name} />

	<meta name="twitter:card" content="summary" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={portrait} />
	<meta name="twitter:image:alt" content={profile.name} />

	<!-- eslint-disable-next-line svelte/no-at-html-tags -- Checked-in profile data serialized with markup escaped. -->
	{@html structuredData}
</svelte:head>

<Hero />
<Projects />
<Experience />
<Contact />
