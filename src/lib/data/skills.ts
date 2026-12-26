export const skillGroups = [
  {
    title: 'Programming & data',
    skills: ['Python', 'TypeScript', 'SQL', 'pandas', 'NumPy'],
    projects: ['ai-csv-importer', 'ipl-prediction'],
    description:
      'Work with structured data, build application interfaces, and connect model outputs to usable workflows.',
  },
  {
    title: 'Machine learning',
    skills: ['scikit-learn', 'CatBoost', 'PyTorch', 'Model calibration'],
    projects: ['ipl-prediction', 'placement-llm'],
    description:
      'Evaluate models on held-out data and communicate uncertainty when making predictions.',
  },
  {
    title: 'LLM applications',
    skills: ['Embedding models', 'Semantic search', 'LLM re-ranking', 'LangChain', 'LangGraph'],
    projects: ['qwen3-fine-tuning', 'jack-rag-assistant', 'ai-csv-importer'],
    description:
      'Retrieve relevant results, extract structured fields, and put language models inside application workflows.',
  },
  {
    title: 'API & product development',
    skills: ['FastAPI', 'Flask', 'Express', 'Next.js', 'Docker', 'Git'],
    projects: ['voyage-estimation', 'deskly'],
    description:
      'Build APIs and interfaces around core application logic, with predictable validation and error handling.',
  },
  {
    title: 'Testing and access control',
    skills: ['Role-based access', 'Audit logs', 'Automated tests', 'Input validation'],
    projects: ['deskly', 'ai-csv-importer'],
    description:
      'Deskly records ticket changes and checks team permissions. The CSV importer tests field extraction, retries and validation.',
  },
  {
    title: 'Model training and evaluation',
    skills: ['QLoRA', 'Unsloth', 'Recall@10', 'Calibration curves'],
    projects: ['qwen3-fine-tuning', 'recommendation-engine', 'ipl-prediction'],
    description:
      'I compare training and validation loss, check retrieval quality and measure how closely predicted probabilities match outcomes.',
  },
] as const;
