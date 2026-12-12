export const profile = {
	name: 'Lucas Spain',
	title: 'Staff Software Engineer',
	location: 'Quad Cities',
	employer: 'John Deere',
	intro: ['AI enablement and agent deployment', 'FastMCP and shared infrastructure'],
	email: 'lnsjds@gmail.com',
	github: 'https://github.com/lucasspain13',
	linkedin: 'https://www.linkedin.com/in/lucas-spain-24189715a'
};

export const categories = ['AI systems', 'Web applications', 'Developer tools'] as const;

type Category = (typeof categories)[number];

export type Project = {
	slug: string;
	title: string;
	category: Category;
	affiliation: string;
	summary: string;
	bullets?: string[];
	status?: string;
	methods?: string[];
	links?: { label: string; href: string }[];
	featured?: boolean;
};

export const projects: Project[] = [
	{
		slug: 'dealer-ai',
		title: 'Unified Dealer Assistant',
		category: 'AI systems',
		affiliation: 'John Deere',
		featured: true,
		summary: 'One assistant across dealer applications',
		bullets: [
			'Merged separate agents for Sales, Aftermarket, and other product areas into one',
			'Turned dealer feedback into regression tests'
		]
	},
	{
		slug: 'dealer-assistant',
		title: 'Dealer Assistant',
		category: 'AI systems',
		affiliation: 'John Deere',
		featured: true,
		summary: 'Sales support for John Deere dealers',
		bullets: [
			'Added equipment specification lookup to dealer chat',
			'Faster warranty checks using equipment records'
		]
	},
	{
		slug: 'realtime-sales',
		title: 'Joe, the Virtual Sales Representative',
		category: 'AI systems',
		affiliation: 'John Deere',
		status: 'Dealership pilot',
		featured: true,
		summary: 'AI sales kiosk with a HeyGen avatar and live salesperson handoff',
		bullets: [
			'Co-led development from prototype to dealership pilot',
			'WebRTC audio and video with Silero VAD for voice activity detection',
			'Vostok for facial tracking and speech detection',
			'OpenAI model responses streamed back to the avatar for speech'
		]
	},
	{
		slug: 'ops-room',
		title: 'Ops Room',
		category: 'AI systems',
		affiliation: 'John Deere',
		status: 'Experimental pilot · No launch',
		featured: true,
		summary: 'Shared chat for dealership staff and AI agents',
		bullets: [
			'Enabled agents to exchange messages in the chat',
			'Routed staff questions to agents without requiring an explicit mention'
		]
	},
	{
		slug: 'build-and-price',
		title: 'Build & Price',
		category: 'Web applications',
		affiliation: 'John Deere',
		summary: 'Equipment configuration web app',
		bullets: ['Merged three React frontends into one app with shared state and faster first paint'],
		methods: ['React'],
		links: [{ label: 'Deere equipment configurator', href: 'https://configurator.deere.com/' }]
	},
	{
		slug: 'agent-platform',
		title: 'AI tools and deployment',
		category: 'Developer tools',
		affiliation: 'John Deere',
		summary: 'Shared infrastructure for configuring and deploying AI agents',
		bullets: [
			'FastMCP integrations with existing services',
			'MCP Apps that open interactive tool panels in dealer chat'
		],
		methods: ['Python', 'FastMCP', 'MCP Apps']
	},
	{
		slug: 'completions-api',
		title: 'Completions API',
		category: 'Developer tools',
		affiliation: 'John Deere',
		summary: 'Internal API for model responses scoped to each request',
		bullets: ['Exposed tool calling and structured output to internal applications']
	},
	{
		slug: 'francois',
		title: 'Francois, the GitHub bot',
		category: 'Developer tools',
		affiliation: 'John Deere',
		summary: 'Automation for issue triage and pull request reviews',
		bullets: ['Added automated retries and rollback for CI workflows'],
		methods: ['GitHub Actions', 'AWS Lambda', 'Terraform']
	},
	{
		slug: 'delivery-pipeline',
		title: 'Automated release pipeline',
		category: 'Developer tools',
		affiliation: 'John Deere',
		summary: 'Browser-tested Java releases on AWS',
		bullets: [
			'Cut deployment time from a day to 20 minutes',
			'Built a pipeline that other teams reused'
		],
		methods: ['GitHub Actions', 'AWS', 'Playwright']
	},
	{
		slug: 'pride-in-motion',
		title: 'Pride in Motion',
		category: 'Web applications',
		affiliation: 'Volunteer work',
		summary: 'League website for a Quad Cities LGBTQIA+ sports nonprofit',
		bullets: [
			'Season registration, schedules, and results for players',
			'Volunteer tools to publish results and recognize season sponsors'
		],
		methods: ['React', 'TypeScript', 'Supabase', 'AWS'],
		links: [
			{ label: 'Visit site', href: 'https://prideinmotion.com/' },
			{
				label: 'WQAD coverage of the league',
				href: 'https://www.youtube.com/watch?v=D0dL16ZB4UQ'
			}
		]
	},
	{
		slug: 'wyoming',
		title: 'Wyoming speech recognition',
		category: 'AI systems',
		affiliation: 'Open source',
		summary: 'Local transcription with speaker identification',
		bullets: [
			'Switched transcription to NVIDIA NeMo Parakeet',
			'Added speaker labels matched against locally enrolled voice embeddings'
		],
		methods: ['Python', 'NeMo Parakeet', 'Wyoming protocol'],
		links: [
			{
				label: 'View code',
				href: 'https://github.com/lucasspain13/wyoming-faster-whisper-recognition'
			}
		]
	},
	{
		slug: 'local-voice',
		title: 'Luna for Home Assistant',
		category: 'AI systems',
		affiliation: 'Personal project',
		summary: 'Local voice control for Home Assistant',
		bullets: [
			'Added a model fallback for ambiguous requests within existing device permissions',
			'Tested command routing with simulated devices'
		],
		methods: ['Home Assistant Assist', 'Python', 'Conversation routing']
	},
	{
		slug: 'print-workbench',
		title: '3D print workbench',
		category: 'Web applications',
		affiliation: 'Personal project',
		summary: 'Mobile workbench for multi-material 3D prints',
		bullets: ['Built per-plate storage for models, material settings, and toolpath previews']
	}
];

type Experience = {
	period: string;
	title: string;
	organization: string;
	bullets: string[];
};

export const experience: Experience[] = [
	{
		period: 'Dec 2026–present',
		title: 'Staff Software Engineer',
		organization: 'John Deere · AI Solutions',
		bullets: [
			'AI enablement and shared deployment infrastructure',
			'FastMCP integrations for dealer tools',
			'Unified Dealer Assistant across dealer applications'
		]
	},
	{
		period: 'Sep 2025–Dec 2026',
		title: 'Senior Software Engineer',
		organization: 'John Deere · AI Solutions',
		bullets: [
			'Interactive tools in dealer chat through MCP Apps',
			'Regression tests drawn from feedback on earlier answers',
			'Agent development workshops and mentoring for engineers and interns'
		]
	},
	{
		period: 'Dec 2024–Sep 2025',
		title: 'Software Engineer',
		organization: 'John Deere',
		bullets: [
			'Dealer Assistant sales workflows and equipment information retrieval',
			'Co-led the Virtual Sales Representative pilot'
		]
	},
	{
		period: 'Jun 2022–Dec 2024',
		title: 'Software Engineer',
		organization: 'John Deere',
		bullets: [
			'Joined through the Information Technology Development Program',
			'Consolidated React frontends for Build & Price',
			'Automated browser tests and AWS releases'
		]
	},
	{
		period: '2021–2022',
		title: 'Graduate Teaching Assistant',
		organization: 'University of Iowa',
		bullets: [
			'Led undergraduate programming and logic labs',
			'Reviewed and gave feedback on student work'
		]
	}
];

export const education = {
	title: 'Master of Computer Science',
	institution: 'University of Iowa',
	year: '2022'
};
