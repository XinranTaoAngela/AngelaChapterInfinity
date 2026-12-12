// Career content transcribed from the user-provided AI_PM (4).pdf.
export interface EducationEntry {
  school: string
  degree: string
  period: string
  details: string[]
}

export interface ExperienceEntry {
  role: string
  org: string
  period: string
  bullets: string[]
}

export interface PublicationEntry {
  citation: string
  link?: string
  linkLabel?: string
}

export const PROFILE = {
  name: 'Angela (Xinran) Tao',
  headline: 'Technical Product Manager — AI Evaluation & Voice AI',
}

export const EDUCATION: EducationEntry[] = [
  {
    school: 'Northeastern University',
    degree: 'Master of Science in Artificial Intelligence',
    period: 'Sep 2024 – May 2026',
    details: ['GPA: 3.9/4.0'],
  },
  {
    school: 'New York University',
    degree: 'Bachelor of Science in Computer Science',
    period: 'Sep 2020 – May 2024',
    details: [],
  },
]

export const EXPERIENCE: ExperienceEntry[] = [
  {
    role: 'AI Product Manager – Evaluation & Intelligence',
    org: 'Plaud AI',
    period: 'June 2026 – Present',
    bullets: [
      'Led the 0-to-1 development of Aperture, an internal AI evaluation platform, owning product strategy, technical requirements, and end-to-end delivery to enable scalable, self-service evaluation across product and engineering teams.',
      'Co-led company-wide AI evaluation within a two-person team, establishing benchmarks, quality metrics, and release criteria across AI products; transitioned centralized evaluation services into decentralized infrastructure.',
      'Designed evaluation workflows for multi-step AI agents using persona-based simulation, failure analysis, and quality dashboards to measure end-to-end performance and inform engineering and product decisions.',
      'Own Transcript & Intelligence initiatives, including live transcription and translation, driving roadmap, PRDs, quality measurement, experimentation, A/B testing, and rollout strategy across Engineering, Data Analytics, Design, PMM, and Monetization.',
      'Launched Brief Summary, balancing AI quality, inference cost, and responsiveness to deliver a 20% cost reduction and 40% latency reduction.',
    ],
  },
  {
    role: 'AI / Machine Learning Engineering Intern',
    org: 'Zscaler',
    period: 'May 2025 – Aug 2025',
    bullets: [
      'Designed and shipped an enterprise LLM guardrail system, translating AI safety and compliance requirements into production-ready engineering solutions.',
      'Built automated testing, regression checks, and CI/CD pipelines using Docker, Kubernetes, and AWS to improve deployment reliability and release confidence.',
      'Developed monitoring and observability pipelines using Grafana and Loki, enabling faster failure diagnosis and production troubleshooting.',
    ],
  },
  {
    role: 'AI Research & Development Intern',
    org: 'Digital China',
    period: 'Jun 2024 – Aug 2024',
    bullets: [
      'Built an end-to-end LLM evaluation framework and quality dashboards using Python and SQL, measuring multi-step agent behavior, tool-calling performance, and regression risks.',
      'Designed and implemented a synthetic data pipeline that improved agent tool-calling accuracy from 86.4% to 92.1%, translating evaluation insights into measurable model performance improvements.',
    ],
  },
  {
    role: 'Research Assistant / Teaching Assistant (Machine Learning / NLP)',
    org: 'Northeastern University',
    period: 'Sep 2024 – Present',
    bullets: [
      'Conducted multimodal AI research, implementing PyTorch models and designing ablation and reliability experiments to identify performance drivers, model limitations, and improve robustness.',
    ],
  },
]

export const SKILLS = [
  {
    title: 'Product Management',
    items: ['0-to-1 Product Development', 'Platform Strategy', 'Roadmapping', 'PRDs', 'Rapid Prototyping', 'Experimentation', 'Success Metrics', 'Cross-functional Leadership'],
  },
  {
    title: 'AI Evaluation',
    items: ['LLM Evaluation', 'Benchmark Design', 'Agent Trajectory Evaluation', 'Persona-based Simulation', 'Synthetic Data Generation', 'Regression Testing', 'Failure Analysis', 'A/B Testing'],
  },
  {
    title: 'Applied AI / ML',
    items: ['Voice AI', 'Speech Transcription', 'Translation', 'AI Agents', 'Multimodal AI', 'RAG', 'PyTorch', 'LangChain', 'Quality-Cost-Latency Optimization'],
  },
  {
    title: 'Engineering',
    items: ['Python', 'SQL', 'Java', 'C++', 'LLM APIs', 'AWS', 'Docker', 'Kubernetes', 'CI/CD', 'Snowflake', 'Grafana', 'Loki'],
  },
]

export const PUBLICATIONS: PublicationEntry[] = [
  {
    citation: 'Tao, A. et al. Agent Tool-Calling Benchmarks for LLM Evaluation – arXiv:2412.15660 (2024).',
    link: 'https://arxiv.org/abs/2412.15660',
  },
  {
    citation: 'Tao, X., Song, X., Wu, J., and Khoei, T. T. RCAL: Reinforced Cross-Modal Alignment for Multimodal Sentiment Analysis with Sparse Visual Frames. IEEE ICASSP 2026 (Accepted).',
    link: 'https://www.cmsworkshops.com/ICASSP2026/view_paper.php?PaperNum=14839',
    linkLabel: 'Paper details',
  },
]

export const CONTACT = {
  email: 'xinran.tao2001@gmail.com',
  linkedin: 'https://www.linkedin.com/in/xinran-tao-a03291208',
  github: 'https://github.com/XinranTaoAngela',
  location: 'San Francisco Bay Area, CA',
}
