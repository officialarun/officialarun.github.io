// Everything shown on the site lives in this file.
// Put your own images in public/ and point the paths here at them,
// e.g. public/portrait.png -> 'portrait.png'.

export const profile = {
  firstName: 'ARUN KUMAR',
  lastName: 'PANDEY',
  role: 'Software Engineer',
  intro: 'Focused on AI/ML, backend engineering and DevOps. Building agentic AI apps, RAG pipelines and production-ready systems.',
  // While this is empty, the contact buttons open LinkedIn instead.
  email: '',
  availability: 'Available for New Project',
  yearsLabel: '',
  // Two images of the same size and pose. The second is revealed around the cursor.
  // With only one colour photo, use it for both: the first is shown in grayscale.
  portrait: 'portrait.webp',
  portraitReveal: 'portrait.webp',
}

// Icons available: github, linkedin, instagram, dribbble, behance, link
export const socials = [
  { label: 'GitHub', icon: 'github', url: 'https://github.com/officialarun' },
  { label: 'LinkedIn', icon: 'linkedin', url: 'https://www.linkedin.com/in/arun-pandey-118692201/' },
  { label: 'Instagram', icon: 'instagram', url: 'https://www.instagram.com/arunpandey0600/' },
]

// Used by the contact buttons.
export const contactUrl = profile.email
  ? `mailto:${profile.email}`
  : socials.find((s) => s.label === 'LinkedIn').url

export const contact = {
  heading: 'HAVE A PROJECT IN MIND?',
  text: "Together, we can create something clear and impactful. Let's collaborate to bring your ideas to life.",
}

// Optional "View All Work" button. Set to '' to hide it.
export const allWorkUrl = 'https://github.com/officialarun?tab=repositories'

// The pinned repositories from https://github.com/officialarun
export const projects = [
  {
    slug: 'raglens',
    name: 'raglens',
    title: 'raglens - RAG Evaluation Toolkit',
    type: 'AI/ML', // used by the filter tabs
    tags: ['RAG', 'Python'],
    summary:
      'A provider-agnostic toolkit for building, benchmarking and evaluating Retrieval-Augmented Generation systems.',
    description:
      'Structure-aware PDF ingestion, five retrieval strategies and end-to-end RAGAS evaluation, packaged as a pip-installable CLI with a Streamlit dashboard. In the project benchmark, hybrid retrieval reached 91.5% Hit@5 and hierarchical retrieval 95.0% Section Hit@5.',
    focus: 'Retrieval, Evaluation, Developer Tooling',
    tools: ['Python', 'RAGAS', 'Streamlit', 'Docker'],
    liveUrl: 'https://huggingface.co/spaces/Arun-56/raglens-demo',
    repoUrl: 'https://github.com/officialarun/RAG-Eval-Frameworks',
    cover: 'projects/raglens.webp',
    gallery: ['projects/raglens.webp', 'projects/raglens-benchmark.png'],
  },
  {
    slug: 'devsecops-argocd',
    name: 'DevSecOps with Argo CD',
    title: 'DevSecOps Pipeline with Argo CD',
    type: 'DevOps',
    tags: ['DevSecOps', 'Kubernetes'],
    summary: 'An end-to-end DevSecOps pipeline that ships a Tetris game to AWS EKS.',
    description:
      'Terraform provisions the Jenkins server and the EKS cluster. Jenkins pipelines run SonarQube code analysis, OWASP Dependency-Check and Trivy scans, then build and push the Docker image. Argo CD deploys the application to Kubernetes.',
    focus: 'CI/CD, Security, Infrastructure as Code',
    tools: ['Jenkins', 'Argo CD', 'Terraform', 'Docker', 'AWS EKS', 'Trivy', 'SonarQube'],
    repoUrl: 'https://github.com/officialarun/DevSecOps-with-Argocd',
    cover: 'projects/devsecops.webp',
    gallery: ['projects/devsecops.webp'],
  },
  {
    slug: 'spot-the-fake-photo',
    name: 'Spot the Fake Photo',
    title: 'Spot the Fake Photo - Recaptured Image Detection',
    type: 'AI/ML',
    tags: ['Computer Vision', 'OpenCV'],
    summary: 'Tells a real camera photo apart from a photo of a screen or printout.',
    description:
      'Uses 38 hand-crafted image features, such as moire patterns, glare, noise and banding, with a gradient boosting classifier. It reached 94.0% accuracy and 0.982 AUC-ROC in group-aware 5-fold cross-validation, and runs on a CPU in about 43 ms.',
    focus: 'Classical Computer Vision, Machine Learning',
    tools: ['Python', 'OpenCV', 'scikit-learn'],
    repoUrl: 'https://github.com/officialarun/SalesCode_Task',
    cover: 'projects/fake-photo.webp',
    gallery: ['projects/fake-photo.webp'],
  },
  {
    slug: 'self-red-teaming-research-platform',
    name: 'Research Agents',
    title: 'Self Red-Teaming Multi-Agent Research Platform',
    type: 'AI/ML',
    tags: ['Agentic AI', 'LangGraph'],
    summary: 'A multi-agent AI research platform that tests its own safety.',
    description:
      'A LangGraph pipeline searches, summarizes, writes and verifies research reports. Around it are automated evaluation, short and long-term memory, semantic caching, safety guardrails, LiteLLM model routing and a red-teaming dashboard, with Terraform for AWS and Azure.',
    focus: 'Agentic AI, Backend, AI Safety',
    tools: ['Python', 'LangGraph', 'FastAPI', 'LiteLLM', 'Redis', 'Terraform'],
    repoUrl: 'https://github.com/officialarun/self-red-teaming-multi-agent-research-platform',
    cover: 'projects/research-agents.webp',
    gallery: ['projects/research-agents.webp'],
  },
  {
    slug: 'intelligraph-ai',
    name: 'IntelliGraph AI',
    title: 'IntelliGraph AI - Source-Grounded Intelligence',
    type: 'AI/ML',
    tags: ['LLM', 'Data Pipeline'],
    summary: 'Collects AI industry intelligence in which every record traces back to a real source.',
    description:
      'Ingests public APIs and RSS feeds, extracts structured records with an LLM provider chain, validates them with strict schemas, resolves entity names conservatively and exports to CSV or Google Sheets.',
    focus: 'Data Engineering, LLM Extraction',
    tools: ['Python', 'Pydantic', 'Gemini', 'PostgreSQL', 'SQLite'],
    repoUrl: 'https://github.com/officialarun/intelligraph-ai',
    cover: 'projects/intelligraph.webp',
    gallery: ['projects/intelligraph.webp'],
  },
  {
    slug: 'eks-gitops-monitoring',
    name: 'EKS with GitOps',
    title: 'EKS with GitOps and Monitoring',
    type: 'DevOps',
    tags: ['AWS', 'GitOps'],
    summary: 'Production-style infrastructure for a MERN chat application on AWS EKS.',
    description:
      'Terraform builds the AWS infrastructure, Argo CD deploys the application to Kubernetes from Git, and Prometheus, Grafana and Fluent Bit cover monitoring and logging.',
    focus: 'Cloud Infrastructure, GitOps, Observability',
    tools: ['AWS EKS', 'Terraform', 'Argo CD', 'Prometheus', 'Grafana', 'Docker'],
    repoUrl: 'https://github.com/officialarun/EKS_with_GITOPS_and_MONITORING',
    cover: 'projects/eks-gitops.webp',
    gallery: ['projects/eks-gitops.webp'],
  },
]

export const services = [
  {
    name: 'Agentic AI & RAG',
    text: 'Agentic AI applications and retrieval pipelines, with evaluation built in.',
    image: 'projects/research-agents.webp',
  },
  {
    name: 'Backend Engineering',
    text: 'APIs and data pipelines designed to be production-ready.',
    image: 'projects/intelligraph.webp',
  },
  {
    name: 'DevOps & Cloud',
    text: 'CI/CD, infrastructure as code, Kubernetes, GitOps and monitoring.',
    image: 'projects/eks-gitops.webp',
  },
]

// The Experience section stays hidden while this list is empty. Add entries like:
// { company: 'Name', role: 'Title', period: 'Jan 2025 - Now', image: 'projects/raglens.webp' },
export const experience = []
