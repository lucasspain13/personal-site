export const profile = {
	name: 'Lucas Spain',
	title: 'Staff Software Engineer',
	location: 'Quad Cities',
	employer: 'John Deere',
	intro:
		'I help teams deploy AI agents. I build shared infrastructure and connect agents to dealer tools with FastMCP.',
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
	details?: string[];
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
		summary:
			'I’m bringing several specialized agents together in one assistant for John Deere dealers. It’s designed to work across the applications dealers already use.',
		details: [
			'A dealer should be able to ask a question without first deciding which agent handles it.',
			'In the earlier Dealer Assistant, I shortened warranty lookups by pulling the relevant equipment record into the conversation.',
			'I turned feedback on earlier answers into regression tests for the move to one assistant.'
		]
	},
	{
		slug: 'pride-in-motion',
		title: 'Pride in Motion',
		category: 'Web applications',
		affiliation: 'Volunteer work',
		featured: true,
		summary:
			'Players can register for a season, find their next game, and check results. I build and maintain the site for this Quad Cities LGBTQIA+ sports nonprofit.',
		details: [
			'League volunteers can manage registrations, publish results, and update sponsor information from season to season.'
		],
		methods: ['React', 'TypeScript', 'Supabase', 'AWS'],
		links: [{ label: 'Visit site', href: 'https://prideinmotion.com/' }]
	},
	{
		slug: 'wyoming',
		title: 'Wyoming speech recognition',
		category: 'AI systems',
		affiliation: 'Open source',
		featured: true,
		summary:
			'I extended an open-source Wyoming speech server to attach a speaker label to the transcript when it recognizes an enrolled voice.',
		details: [
			'Parakeet transcribes the audio, and speaker matching runs locally against enrolled voice embeddings.'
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
		slug: 'agent-platform',
		title: 'AI tools and deployment',
		category: 'Developer tools',
		affiliation: 'John Deere',
		summary:
			'FastMCP gives agents a way to use tools from existing services. I build those connections and work on how agents are configured and deployed.',
		details: [
			'Some tools open a panel people can use right in the conversation. I built those integrations with MCP Apps.'
		],
		methods: ['Python', 'FastMCP', 'MCP Apps']
	},
	{
		slug: 'realtime-sales',
		title: 'Dealership voice kiosk',
		category: 'AI systems',
		affiliation: 'John Deere',
		summary:
			'The kiosk answers equipment questions and can hand the conversation to a salesperson. I co-led the work from prototype to dealership pilot.',
		methods: ['React', 'WebRTC', 'Speech synthesis']
	},
	{
		slug: 'local-voice',
		title: 'Luna for Home Assistant',
		category: 'AI systems',
		affiliation: 'Personal project',
		summary:
			'I built Luna so Home Assistant can handle everyday voice commands locally and pass ambiguous requests to a language model under the same device permissions.',
		details: ['I test command matching and ambiguous requests with simulated devices.'],
		methods: ['Home Assistant Assist', 'Python', 'Conversation routing']
	},
	{
		slug: 'delivery-pipeline',
		title: 'Automated release pipeline',
		category: 'Developer tools',
		affiliation: 'John Deere',
		summary:
			'I cut deployment time from a day to 20 minutes by automating browser tests and releases for a Java application on AWS.',
		details: ['Other teams reused the pipeline.'],
		methods: ['GitHub Actions', 'AWS', 'Playwright']
	},
	{
		slug: 'print-workbench',
		title: '3D print workbench',
		category: 'Web applications',
		affiliation: 'Personal project',
		summary:
			'I built a phone-friendly workspace for multi-material 3D prints. Each plate keeps its own model, material settings, and toolpath preview.'
	}
];

type Experience = {
	period: string;
	title: string;
	organization: string;
	summary: string;
	details?: string[];
};

export const experience: Experience[] = [
	{
		period: 'Dec 2026–present',
		title: 'Staff Software Engineer',
		organization: 'John Deere · AI Solutions',
		summary:
			'My focus is AI enablement. I work on Unified Dealer Assistant and build the shared infrastructure teams use to deploy agents.'
	},
	{
		period: 'Sep 2025–Dec 2026',
		title: 'Senior Software Engineer',
		organization: 'John Deere · AI Solutions',
		summary:
			'I brought interactive tools into dealer chat and used feedback on past answers to expand regression coverage.',
		details: ['I taught agent development workshops and mentored engineers and interns.']
	},
	{
		period: 'Dec 2024–Sep 2025',
		title: 'Software Engineer',
		organization: 'John Deere',
		summary:
			'I built retrieval and product workflows for the Dealer Assistant and co-led a voice kiosk pilot for equipment sales.'
	},
	{
		period: 'Jun 2022–Dec 2024',
		title: 'Software Engineer',
		organization: 'John Deere',
		summary:
			'I joined through the Information Technology Development Program. In Order Management, I brought separate React frontends into one product configuration application and built an automated release pipeline.'
	},
	{
		period: '2021–2022',
		title: 'Graduate Teaching Assistant',
		organization: 'University of Iowa',
		summary: 'I led undergraduate programming and logic labs and gave feedback on student work.'
	}
];

export const education = {
	title: 'Master of Computer Science',
	institution: 'University of Iowa',
	year: '2022'
};
