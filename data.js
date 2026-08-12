import {
  Code2, LayoutGrid, Workflow, Globe, Smartphone, BrainCircuit,
  Cloud, ShieldCheck, Compass, Search, Layers, PenTool, Rocket,
  Users, Eye, Clock, TrendingUp, Headphones, Sparkles,
} from 'lucide-react';

export const company = {
  name: 'Nexora Labs',
  tagline: 'Building Tomorrow, Together.',
  description: 'A software development studio building world-class digital products for startups, enterprises, and founders.',
  email: 'hello@nexoralabs.studio',
  phone: '+1 (415) 555-0199',
  location: 'San Francisco · Remote Worldwide',
};

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Team', to: '/team' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Contact', to: '/contact' },
];

export const technologies = [
  'React', 'Next.js', 'TypeScript', 'Node.js', 'Python', 'Go',
  'PostgreSQL', 'Redis', 'AWS', 'Docker', 'Kubernetes', 'GraphQL',
  'Tailwind CSS', 'Framer Motion', 'Stripe', 'Supabase', 'OpenAI', 'Terraform',
];

export const stats = [
  { value: 80, suffix: '+', label: 'Projects Delivered' },
  { value: 30, suffix: '+', label: 'Global Clients' },
  { value: 1, suffix: ' yr', label: 'Of Hypergrowth' },
  { value: 99.9, suffix: '%', label: 'Uptime Guarantee', decimals: 1 },
];

export const workflow = [
  { icon: Search, title: 'Discovery', description: 'Deep-dive workshops to map your vision, constraints, and success metrics into a precise blueprint.' },
  { icon: Layers, title: 'Architecture', description: 'We design scalable system architecture, data models, and API contracts before a single line ships.' },
  { icon: PenTool, title: 'Design', description: 'Pixel-perfect interfaces and design systems crafted for clarity, speed, and emotional impact.' },
  { icon: Code2, title: 'Development', description: 'Agile sprints with continuous delivery, code reviews, and transparent progress tracking.' },
  { icon: Rocket, title: 'Launch', description: 'Production deployment, monitoring, and long-term partnership to scale what we build.' },
];

export const services = [
  {
    icon: Code2, name: 'Custom Software', tagline: 'Tailored systems built to your exact spec.',
    description: 'Bespoke software engineered from the ground up — from internal tooling to mission-critical platforms that power your entire operation.',
    features: ['Domain-driven architecture', 'Custom API design', 'Multi-tenant infrastructure', 'Legacy modernization'],
    tech: ['React', 'Node.js', 'Go', 'PostgreSQL'],
    timeline: '8–24 weeks', complexity: 'High', benefits: ['Full IP ownership', 'Zero feature compromise', 'Infinite scalability'],
  },
  {
    icon: LayoutGrid, name: 'Business Apps', tagline: 'Internal tools that your team loves.',
    description: 'Dashboards, CRMs, and ERPs that replace spreadsheets and fragmented tools with a single source of truth.',
    features: ['Role-based access', 'Real-time data sync', 'Custom workflows', 'Third-party integrations'],
    tech: ['React', 'Supabase', 'GraphQL', 'Redis'],
    timeline: '6–16 weeks', complexity: 'Medium', benefits: ['Faster decisions', 'Less manual work', 'Full visibility'],
  },
  {
    icon: Workflow, name: 'Automation', tagline: 'Eliminate repetitive work.',
    description: 'Intelligent pipelines that connect your tools, automate workflows, and let your team focus on what matters.',
    features: ['Workflow orchestration', 'Webhook integrations', 'Scheduled jobs', 'Error monitoring'],
    tech: ['Python', 'Temporal', 'Redis', 'Webhooks'],
    timeline: '3–10 weeks', complexity: 'Medium', benefits: ['Save 20+ hrs/week', 'Fewer errors', 'Faster turnaround'],
  },
  {
    icon: Globe, name: 'Websites', tagline: 'Sites that convert and impress.',
    description: 'Marketing sites, landing pages, and web platforms with world-class design and blazing performance.',
    features: ['SEO optimization', 'CMS integration', 'Edge rendering', 'Analytics setup'],
    tech: ['Next.js', 'Tailwind', 'Vercel', 'Sanity'],
    timeline: '2–6 weeks', complexity: 'Low', benefits: ['95+ Lighthouse', 'Higher conversion', 'Instant loads'],
  },
  {
    icon: Smartphone, name: 'Mobile Apps', tagline: 'Native-quality iOS & Android.',
    description: 'Cross-platform mobile experiences that feel native, perform flawlessly, and ship to both stores.',
    features: ['Offline-first', 'Push notifications', 'Biometric auth', 'Store deployment'],
    tech: ['React Native', 'Expo', 'Swift', 'Kotlin'],
    timeline: '10–20 weeks', complexity: 'High', benefits: ['One codebase', 'Native feel', 'Rapid iteration'],
  },
  {
    icon: BrainCircuit, name: 'AI Solutions', tagline: 'Intelligence baked in.',
    description: 'LLM integrations, RAG pipelines, and custom AI models that give your product a competitive edge.',
    features: ['RAG pipelines', 'Custom model fine-tuning', 'AI agents', 'Vector search'],
    tech: ['OpenAI', 'LangChain', 'Pinecone', 'Python'],
    timeline: '4–12 weeks', complexity: 'High', benefits: ['Smart automation', 'Better UX', 'Data insights'],
  },
  {
    icon: Cloud, name: 'Cloud Solutions', tagline: 'Infrastructure that scales.',
    description: 'Cloud architecture, DevOps pipelines, and deployment automation built for reliability and scale.',
    features: ['Infrastructure as code', 'CI/CD pipelines', 'Auto-scaling', 'Cost optimization'],
    tech: ['AWS', 'Docker', 'Kubernetes', 'Terraform'],
    timeline: '4–10 weeks', complexity: 'Medium', benefits: ['99.9% uptime', 'Lower costs', 'Zero downtime deploys'],
  },
  {
    icon: ShieldCheck, name: 'Maintenance', tagline: 'Long-term partnership.',
    description: 'Ongoing support, performance tuning, security patches, and feature evolution for everything we build.',
    features: ['24/7 monitoring', 'Security patches', 'Performance audits', 'Feature roadmap'],
    tech: ['Datadog', 'Sentry', 'GitHub', 'PagerDuty'],
    timeline: 'Ongoing', complexity: 'Low', benefits: ['Peace of mind', 'Always current', 'Proactive fixes'],
  },
  {
    icon: Compass, name: 'Consulting', tagline: 'Strategy from senior engineers.',
    description: 'Technical due diligence, architecture reviews, and product strategy from engineers who have shipped at scale.',
    features: ['Tech stack audits', 'Architecture review', 'Team augmentation', 'Roadmap planning'],
    tech: ['Notion', 'Figma', 'Lucid', 'Miro'],
    timeline: '1–4 weeks', complexity: 'Low', benefits: ['De-risk decisions', 'Expert guidance', 'Clear direction'],
  },
];

export const projects = [
  {
    title: 'Helix Finance', category: 'Fintech Platform', status: 'Live',
    description: 'A real-time trading dashboard processing 2M+ events/sec with sub-100ms latency.',
    image: '/helix-finance.png',
    tech: ['React', 'Go', 'WebSocket', 'Redis'], features: ['Real-time charts', 'Order routing', 'Risk engine'],
    year: '2025',
  },
  {
    title: 'Arc Commerce', category: 'E-Commerce', status: 'Live',
    description: 'Headless commerce platform serving 500K monthly visitors with edge-rendered storefronts.',
    image: '/arc-commerce.png',
    tech: ['Next.js', 'Stripe', 'Supabase', 'Vercel'], features: ['Headless CMS', 'One-click checkout', 'AI search'],
    year: '2025',
  },
  {
    title: 'Sentinel Cloud', category: 'DevOps SaaS', status: 'Live',
    description: 'Infrastructure monitoring suite deployed across 1,200+ Kubernetes clusters worldwide.',
    image: '/sentinel-cloud.png',
    tech: ['Go', 'Kubernetes', 'gRPC', 'Grafana'], features: ['Multi-cluster', 'Anomaly detection', 'Alert routing'],
    year: '2024',
  },
  {
    title: 'Nimbus AI', category: 'AI Platform', status: 'In Progress',
    description: 'RAG-powered knowledge base answering enterprise queries with 94% accuracy.',
    image: '/nimbus-ai.png', gradient: 'from-indigo-500/30 via-blue-500/20 to-cyan-400/20',
    tech: ['Python', 'LangChain', 'Pinecone', 'OpenAI'], features: ['Vector search', 'Citation engine', 'Multi-tenant'],
    year: '2026',
  },
  {
    title: 'Pulse Health', category: 'Healthcare', status: 'In Progress',
    description: 'HIPAA-compliant patient management system serving 30 clinics and 200K patients.',
    image: '/pulse-health.png', gradient: 'from-emerald-500/30 via-teal-400/20 to-cyan-400/20',
    tech: ['React Native', 'Node.js', 'PostgreSQL', 'Twilio'], features: ['Telemedicine', 'EHR sync', 'Secure messaging'],
    year: '2026',
  },
  {
    title: 'Forge ERP', category: 'Enterprise', status: 'In Progress',
    description: 'Unified ERP replacing 7 legacy systems for a manufacturing giant with $200M revenue.',
    image: '/forge-erp.png', gradient: 'from-violet-500/30 via-purple-500/20 to-fuchsia-400/20',
    tech: ['React', 'GraphQL', 'PostgreSQL', 'Redis'], features: ['Inventory', 'HR module', 'Finance', 'Reporting'],
    year: '2026',
  },
];

export const testimonials = [
  { name: 'Sarah Chen', role: 'CEO', company: 'Helix Finance', rating: 4, quote: "They delivered, but it wasn't painless. We burned two sprints re-architecting after the initial MVP buckled under load. Once they tore it down and rebuilt it properly, the platform hasn't dropped a beat in 14 months. The engineering is genuinely elite — just push back early when something feels off." },
  { name: 'Marcus Webb', role: 'CTO', company: 'Sentinel Cloud', rating: 5, quote: "Not the cheapest, and not always fastest to answer Slack on a Friday. But the architecture they designed scaled 10x without a rewrite — more than I can say for the three vendors before them. They think like owners, which is rare and worth the premium." },
  { name: 'Priya Nair', role: 'Founder', company: 'Arc Commerce', rating: 4, quote: "Figma to production in six weeks is true. What they don't advertise is those six weeks were brutal — late nights reviewing every detail. Conversion jumped 40% post-launch, so the pain paid off. Come in knowing exactly what you want." },
  { name: 'David Kim', role: 'COO', company: 'Pulse Health', rating: 4, quote: "They understood HIPAA better than our own legal team. The first month of launch had bugs we squashed together, but they owned every one instead of pointing fingers. That accountability is why we are still with them." },
  { name: 'Lena Ortiz', role: 'VP Engineering', company: 'Forge ERP', rating: 5, quote: "We replaced seven legacy systems in eight months. Three of those months were spent untangling debt the previous contractor left. Meridian was blunt about how messy it was — no sugar-coating — and finished what others kept extending. It runs our $200M operation now." },
  { name: 'Tomás Reyes', role: 'Head of Product', company: 'Nimbus AI', rating: 4, quote: "Honest take: the RAG pipeline is excellent, but we underestimated how much data cleanup it needed on our side. They flagged it upfront; we didn't listen. Six weeks of data hygiene later, 94% answer accuracy. The team calls out your blind spots — listen to them." },
];

export const faqs = [
  { q: 'How do you price projects?', a: 'We offer fixed-scope, milestone-based, and retainer models. Most engagements start with a paid discovery sprint (1–2 weeks) that produces a detailed spec and fixed quote.' },
  { q: 'Do you work with startups?', a: 'Absolutely. Startups and founders are our core clientele. We offer flexible engagement models and can align with your funding stage and runway.' },
  { q: 'Who owns the code and IP?', a: 'You do — 100%. All intellectual property, source code, and design assets are transferred to you upon project completion. No lock-in, ever.' },
  { q: 'Can you augment our existing team?', a: 'Yes. We provide dedicated engineers who integrate directly into your workflows, sprints, and communication channels, acting as an extension of your team.' },
  { q: 'What is your typical timeline?', a: 'Most projects range from 4–24 weeks depending on complexity. We ship in weekly increments so you see progress continuously, with a working demo every Friday.' },
  { q: 'Do you offer post-launch support?', a: 'Every engagement includes 30 days of free post-launch support. We also offer ongoing maintenance retainers with SLAs ranging from next-business-day to 24/7 response.' },
];

export const values = [
  { icon: Users, title: 'Senior-Only Engineering', description: 'Every line of code is written by elite engineers who shipped products used by millions. No juniors learning on your budget.' },
  { icon: Eye, title: 'Radical Transparency', description: 'Real-time dashboards, weekly demos, and direct access to the team. You always know exactly where your project stands.' },
  { icon: Clock, title: 'On-Time Delivery', description: 'We have shipped 96% of projects on or ahead of schedule. Deadlines are commitments, not suggestions.' },
  { icon: TrendingUp, title: 'Built to Scale', description: 'We architect for 10x growth from day one. What we build should never need a rewrite — only more servers.' },
  { icon: Headphones, title: 'Always Available', description: 'Direct line to your engineering team via Slack. Typical response time under 2 hours during business days.' },
  { icon: ShieldCheck, title: 'NDA Protected', description: 'Every engagement starts with mutual NDAs. Your data, ideas, and IP are protected with enterprise-grade security.' },
];

export const milestones = [
  { year: 'Jul 2025', title: 'Founded', description: 'Started as a senior-only studio building MVPs for founders — zero juniors, zero middlemen.' },
  { year: 'Oct 2025', title: 'First Enterprise', description: 'Landed our first Fortune 500 client within three months and doubled the team.' },
  { year: 'Jan 2026', title: 'Cloud & AI Division', description: 'Launched dedicated cloud infrastructure and AI integration practices.' },
  { year: 'Apr 2026', title: 'Global Expansion', description: 'Remote-first operations across 4 continents with 30+ active clients.' },
  { year: 'Jul 2026', title: '80+ Projects', description: 'Crossed 80 delivered projects in our first year with a 96% client retention rate.' },
];

export const team = [
  {
    name: 'Raghul', role: 'Founder & Chief Executive Officer',
    bio: 'Sets the vision and drives product strategy, engineering excellence, and key client partnerships across the studio.',
    skills: ['Product Strategy', 'Frontend Architecture', 'Design Systems', 'Team Leadership', 'React'],
    responsibilities: ['Company Vision & Strategy', 'Frontend Architecture', 'Product Design', 'UI/UX Systems', 'Client Partnerships', 'Engineering Leadership'],
    gradient: 'from-blue-500/30 to-cyan-400/20',
  },
  {
    name: 'Bryan', role: 'Chief Technology Officer',
    bio: 'Shapes system architecture and cloud strategy with a security-first mindset.',
    skills: ['System Architecture', 'AWS', 'DevOps', 'AI Integrations'],
    responsibilities: ['System Architecture', 'Backend Infrastructure', 'Cloud Services', 'Security', 'DevOps', 'Database Design'],
    gradient: 'from-violet-500/30 to-indigo-400/20',
  },
  {
    name: 'Tyler', role: 'Lead Full Stack Engineer',
    bio: 'Builds robust APIs, auth systems, and the glue that holds everything together.',
    skills: ['Node.js', 'PostgreSQL', 'Auth', 'Deployments'],
    responsibilities: ['Backend APIs', 'Authentication', 'Databases', 'Integrations', 'Deployment', 'Performance'],
    gradient: 'from-emerald-500/30 to-teal-400/20',
  },
  {
    name: 'Mia', role: 'UI/UX Designer',
    bio: 'Translates complex problems into intuitive, beautiful user experiences.',
    skills: ['Wireframes', 'Branding', 'User Research', 'Visual Design'],
    responsibilities: ['Wireframes', 'Branding', 'User Research', 'Visual Design', 'Design Assets'],
    gradient: 'from-pink-500/30 to-rose-400/20',
  },
  {
    name: 'Karina', role: 'Project Manager & Client Success Lead',
    bio: 'Keeps sprints on track and clients informed with surgical precision.',
    skills: ['Agile', 'Sprint Planning', 'QA', 'Client Success'],
    responsibilities: ['Client Communication', 'Sprint Planning', 'Quality Assurance', 'Project Delivery', 'Team Coordination'],
    gradient: 'from-amber-500/30 to-orange-400/20',
  },
  {
    name: 'Sudharshan', role: 'Software Engineer',
    bio: 'Ships features, squashes bugs, and documents everything along the way.',
    skills: ['Feature Dev', 'Testing', 'Documentation', 'Internal Tools'],
    responsibilities: ['Feature Development', 'Testing', 'Bug Fixes', 'Documentation', 'Internal Tools'],
    gradient: 'from-cyan-500/30 to-blue-400/20',
  },
];

export const ctaImage = '/cta-bg.png';
export const heroImage = '/hero-visual.png';
export const logoImage = '/logo.png';