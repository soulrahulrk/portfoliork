type ProjectPreview =
  | { kind: "image"; src: string; alt: string }
  | { kind: "flow"; steps: string[] }
  | { kind: "metric"; value: string; label: string };

export interface Project {
  id: string;
  title: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  impact: string;
  tags: string[];
  metrics: { label: string; value: string }[];
  githubUrl: string;
  liveUrl?: string;
  hasApiDocs?: boolean;
  hostedScope?: string;
  demoScope?: string;
  preview: ProjectPreview;
  architecture: {
    inputs: string[];
    processing: string[];
    model: string[];
    decision: string[];
    output: string[];
  };
  details: {
    dataset: string;
    featureEngineering: string[];
    algorithms: string[];
    challenges: string;
    futureImprovements: string;
  };
}

export const projects: Project[] = [
  {
    id: "radar",
    title: "Issue Radar",
    category: "Information retrieval",
    shortDescription: "Find similar GitHub issues, compare rankings and search past triage decisions.",
    fullDescription: "Paste a public issue link or import a backlog. Compare keyword and learned rankings, inspect the evidence and export decisions. An offline Python command also replays a repository in creation order.",
    hostedScope: "Search public issues or import a backlog. Filter your local reviews by verdict, issue or date and export selected decisions. Nothing is posted to GitHub.",
    impact: "On 255 VS Code cases, the learned ranker found the linked report in the first five results 81 times, versus 66 for BM25. BM25 ranked it first more often.",
    tags: ["Python", "BM25", "scikit-learn", "Colab"],
    metrics: [
      {label: "Training pairs", value: "43,735"},
      {label: "Firefox top 5", value: "171/456"},
      {label: "VS Code top 5", value: "81/255"}
    ],
    liveUrl: "https://rahul-live-tools.vercel.app/radar/",
    githubUrl: "https://github.com/soulrahulrk/rahul-live-tools/blob/main/RADAR.md",
    preview: {kind: "image",src: "/previews/live-radar.png",alt: "Issue Radar comparing a VS Code report with earlier issues"},
    architecture: {
      inputs: ["Public issue link or JSON export"],
      processing: ["Filter by creation time", "Rank terms in an inverted index"],
      model: ["BM25", "95 gradient-boosted trees"],
      decision: ["Compare reports and review the evidence"],
      output: ["Exportable decision log"]
    },
    details: {
      dataset: "GitBugs by Avinash Patil. Train on Firefox reports through 2022, validate on 2023, test on later reports and evaluate transfer to VS Code.",
      featureEngineering: ["Retrieve earlier candidates by title and body.", "Compare word pairs, title trigrams and error signatures."],
      algorithms: ["BM25", "Gradient boosting"],
      challenges: "The ranker cannot recover reports missing from its candidate pool. GitHub search is partial and duplicate links are incomplete.",
      futureImprovements: "Evaluate semantic retrieval against the frozen lexical baseline and measure precision on independently reviewed cases."
    },
  },
  {
    id: "qwen3-fine-tuning",
    demoScope: "Explore recorded training metrics and export the underlying samples. No model inference runs in the browser.",
    title: "Qwen3-8B LLM Fine-Tuning Pipeline",
    category: "LLM engineering",
    shortDescription: "Explore a Qwen3-8B fine-tuning run. Compare observations, smooth the loss curve and export raw metrics.",
    fullDescription: "A parameter-efficient fine-tuning pipeline for a multilingual assistant. It covers dataset cleaning and augmentation, adapter training with Unsloth, evaluation, GGUF export, and vLLM serving configuration.",
    impact: "Documents the workflow from multilingual data preparation to model evaluation and deployment configuration.",
    tags: ["Python", "QLoRA", "Unsloth", "Hugging Face", "vLLM"],
    metrics: [{ label: "Base model parameters", value: "8B" }, {label:"Trainable parameters",value:"0.53%"},{label:"Training loss",value:"1.4033"},{label:"Evaluation loss",value:"1.502"}],
    githubUrl: "https://github.com/soulrahulrk/model-finetune",
    preview: { kind: "flow", steps: ["Prepare data", "Fine-tune Qwen3-8B", "Evaluate and export"] },
    architecture: {
      inputs: ["Hindi, Hinglish, and English conversations"],
      processing: ["Audit and deduplicate", "Augment and split"],
      model: ["Qwen3-8B", "QLoRA adapters with Unsloth"],
      decision: ["Evaluate held-out responses", "Check robustness"],
      output: ["GGUF and safetensors exports", "vLLM configuration"],
    },
    details: {
      dataset: "Multilingual conversations, supplemented with synthetic examples and manually written dialogues.",
      featureEngineering: ["Cleans and deduplicates training examples.", "Separates data into training and validation splits."],
      algorithms: ["Supervised fine-tuning", "QLoRA", "Text and safety evaluation"],
      challenges: "The small original dataset requires careful augmentation and evaluation across multiple languages.",
      futureImprovements: "Measure quality across a larger set of multilingual prompts and compare latency after quantization.",
    },
  },
  {
    id: "jack-rag-assistant",
    demoScope: "Search 18 curated films by title or theme. The demo uses local tags. The larger index and language model run in the Python project.",
    title: "Jack — RAG-Powered AI Assistant",
    category: "Retrieval-augmented generation",
    shortDescription: "Find similar sci-fi films by theme and build a watchlist. The full Python assistant also answers questions using retrieval.",
    fullDescription: "Jack uses a local Phi-3.5-mini model to answer questions about sci-fi films and TV. It retrieves evidence from FAISS, applies domain guardrails, and manages conversational context.",
    impact: "Runs locally and grounds responses in a searchable domain knowledge base.",
    tags: ["Python", "FAISS", "Phi-3.5-mini", "Sentence Transformers"],
    metrics: [{ label: "Sci-fi titles indexed", value: "~3,600" }, { label: "Semantic chunks", value: "~18,000" }],
    githubUrl: "https://github.com/soulrahulrk/jack-scifi-bot",
    preview: { kind: "flow", steps: ["Embed question", "Retrieve with FAISS", "Generate locally"] },
    architecture: {
      inputs: ["User question", "Conversation history"],
      processing: ["Check domain", "Embed the query"],
      model: ["FAISS index", "Phi-3.5-mini"],
      decision: ["Check retrieval relevance", "Compress and deduplicate context"],
      output: ["Grounded sci-fi answer"],
    },
    details: {
      dataset: "About 3,600 sci-fi movie and TV titles, with roughly 18,000 searchable chunks.",
      featureEngineering: ["Creates several semantic chunk types per title.", "Tracks entities and summarizes earlier conversation turns."],
      algorithms: ["Sentence embeddings", "Vector retrieval", "Local language model inference"],
      challenges: "The assistant must keep conversations on topic while handling follow-up questions and limited context.",
      futureImprovements: "Expand retrieval evaluations for multi-turn questions and calibrate relevance thresholds on a larger benchmark.",
    },
  },
  {
    id: "ai-csv-importer",
    liveUrl: "https://rahul-live-tools.vercel.app/csv/",
    hostedScope: "Search and page through accepted contacts, skipped records and warnings. The hosted importer uses rules. Model providers are optional in the original build.",
    title: "AI-Powered CSV Importer — GrowEasy CRM",
    category: "LLM application",
    shortDescription: "Review invoices, search PDFs and clean contact lists. Check column matches and export just the rows you need.",
    fullDescription: "A CRM import workflow that uses a language model to infer what each column means from its header and sample values. Users can preview the source, confirm the import, and inspect results, including skipped rows.",
    impact: "A single import flow handles varied CSV layouts without asking users to map every column by hand.",
    tags: ["TypeScript", "Next.js", "Express", "Zod"],
    metrics: [{ label: "Tests documented", value: "58" }],
    githubUrl: "https://github.com/soulrahulrk/ai-csv-importer",
    preview: { kind: "image", src: "/images/importer.webp", alt: "AI CSV Importer with the CSV upload area" },
    architecture: {
      inputs: ["Lead CSV", "Target CRM schema"],
      processing: ["Parse rows", "Partition into batches"],
      model: ["Provider adapter", "LLM field mapping"],
      decision: ["Schema validation", "Retry failed batches"],
      output: ["Live progress", "Import results", "CSV or JSON export"],
    },
    details: {
      dataset: "Example lead CSVs with varied headers, values, and missing fields.",
      featureEngineering: ["Uses both column names and sample values for field mapping.", "Shares one Zod schema across the import flow."],
      algorithms: ["Semantic field mapping", "Bounded concurrent batches", "Retry backoff"],
      challenges: "A failed batch can be retried or skipped without discarding successful batches.",
      futureImprovements: "Evaluate mapping accuracy against a labeled set of realistic CSV layouts.",
    },
  },
  {
    id: "recommendation-engine",
    title: "SHL Assessment Recommender",
    category: "Information retrieval",
    shortDescription: "Match a job description to 377 SHL tests with semantic search and FLAN-T5 reranking.",
    fullDescription: "MiniLM finds related assessments while keyword search picks up explicit skills. The service applies your filters, then FLAN-T5 scores the top ten on the same server. You can switch off reranking and export the shortlist.",
    impact: "Mean Recall@10 increased from 28.22% to 33.11% on ten training queries used during development. Two queries had no hit. Reranking changes the order of the same ten results. Performance on new roles still needs independent testing.",
    tags: ["MiniLM", "FLAN-T5", "FastAPI", "Python", "React", "ONNX Runtime", "Semantic search", "LLM"],
    metrics: [{ label: "Catalog entries", value: "377" }, { label: "Training Recall@10", value: "33.11%" }, { label: "Training queries", value: "10" }],
    liveUrl: "https://shl-finder-rk.vercel.app",
    hasApiDocs: true,
    githubUrl: "https://github.com/soulrahulrk/shl-recommendation-engine-Description-SHL-Assessment-Recommendation-Engine",
    preview: { kind: "flow", steps: ["Job description", "Match skills", "Rank tests"] },
    architecture: {
      inputs: ["Job description", "Assessment catalog"],
      processing: ["Identify skills and related terms", "Apply time and type filters"],
      model: ["MiniLM sentence embeddings", "Weighted keyword search", "FLAN-T5-small relevance scoring"],
      decision: ["Rank tests for coverage of requested skills"],
      output: ["Assessment names", "Catalog links"],
    },
    details: {
      dataset: "377 individual test solutions from a December 2025 SHL catalog snapshot.",
      featureEngineering: ["Normalizes skill names and aliases.", "Uses the upper end of each duration range when filtering."],
      algorithms: ["Cosine similarity", "Keyword scoring", "Skill coverage", "Weighted rank fusion"],
      challenges: "Role descriptions vary in length and specificity, and can require a mix of technical and behavioral assessments.",
      futureImprovements: "Compare retrieval and re-ranking variants on a larger labeled query set.",
    },
  },
  {
    id: "ipl-prediction",
    liveUrl: "https://rahul-live-tools.vercel.app/ipl/",
    hostedScope: "Enter completed overs, legal balls, runs, wickets and a chase target when applicable. Predictions assume a standard 20-over game. Rain adjustments, player and venue effects are outside this model.",
    title: "IPL Prediction",
    category: "Predictive modeling",
    shortDescription: "Project a first-innings total, estimate chase odds and pin a score to compare forecasts.",
    fullDescription: "Two gradient boosting models estimate scoring and winning chances from a manually entered match state. Compare the next six balls or pin a forecast to measure how the odds change.",
    impact: "The models were evaluated on 7,452 match states from 31 games in May 2026. States in each game are correlated and late chases can be easier to predict.",
    tags: ["Python", "scikit-learn", "Cricsheet", "React"],
    metrics: [{ label: "Score MAE", value: "14.92 runs" }, { label: "State win accuracy", value: "71.69%" }, { label: "Brier score", value: "0.180" }],
    githubUrl: "https://github.com/soulrahulrk/ipl-prediction",
    preview: { kind: "metric", value: "14.92", label: "Mean absolute error in runs" },
    architecture: {
      inputs: ["Cricsheet ball-by-ball data", "Current match state"],
      processing: ["Create match-state features", "Prepare historical splits"],
      model: ["Histogram gradient boosting for scores and outcomes"],
      decision: ["Compare six-ball scenarios", "Calculate changes in win chance"],
      output: ["First-innings total", "Batting side win probability"],
    },
    details: {
      dataset: "Cricsheet records for 779 training matches through April 2026, with 31 later games held out.",
      featureEngineering: ["Transforms ball-by-ball events into match-state features.", "Calculates scoring pace and remaining chase requirements."],
      algorithms: ["Entity embeddings", "Gradient-boosted trees", "Isotonic calibration"],
      challenges: "Beyond predicting winners, live probabilities need to reflect uncertainty as match conditions change.",
      futureImprovements: "Track calibration and score errors by innings phase across future seasons.",
    },
  },
  {
    id: "placement-llm",
    demoScope: "Compare 12 sample listings. Mandatory requirements determine eligibility. Preferred skills only break ties.",
    title: "College Placement Intelligence",
    category: "Decision support",
    shortDescription: "Compare a profile with 12 sample roles and see which skills or academic requirements are missing.",
    fullDescription: "A prototype for engineering college placement teams that evaluates eligibility and placement risks, then explains candidate rankings using academic and skills data.",
    impact: "Surfaces the rules and factors behind rankings so placement teams can review them.",
    tags: ["Python", "Streamlit", "Pydantic"],
    metrics: [{ label: "Sample roles", value: "12" }, { label: "Eligibility checks", value: "3" }],
    githubUrl: "https://github.com/soulrahulrk/college-placement-intelligence",
    preview: { kind: "flow", steps: ["Eligibility criteria", "Scoring", "Explanations"] },
    architecture: {
      inputs: ["Student profiles", "Company criteria"],
      processing: ["Validate profiles", "Calculate profile features"],
      model: ["Eligibility rules", "Logistic regression"],
      decision: ["Rank eligible profiles", "Explain scoring"],
      output: ["Officer view", "Student view"],
    },
    details: {
      dataset: "Structured student profiles, company criteria, and historical records modeled for the prototype.",
      featureEngineering: ["Represents eligibility and skills as structured inputs.", "Supports spreadsheet data imports."],
      algorithms: ["Rule-based eligibility", "Logistic regression", "Fairness auditing"],
      challenges: "Users need to understand which factors affect a ranking and when to review the result manually.",
      futureImprovements: "Evaluate the prototype on representative data with placement teams and validate scoring assumptions.",
    },
  },
  {
    id: "voyage-estimation",
    title: "AI Voyage Estimation & Decision System",
    category: "Decision support",
    shortDescription: "Compare freight income and fuel costs on 18 sea routes with published nautical distances.",
    fullDescription: "Trace each distance to its source, reverse the route or enter an operator estimate. The planner calculates sailing time, fuel, net profit and return on cost. The chart is schematic. Static references do not reflect current restrictions and are unsuitable for navigation.",
    impact: "For Singapore to Shanghai the planner uses 2,207 nautical miles. At 14 knots, the default assumptions give 6.57 days at sea and $48,591.07 estimated profit.",
    tags: ["Python", "FastAPI", "React", "D3"],
    metrics: [{ label: "Reversible routes", value: "18" }],
    liveUrl: "https://voyage-planner-rk.vercel.app",
    hasApiDocs: true,
    githubUrl: "https://github.com/soulrahulrk/AI-Voyage-Estimation-Decision-System",
    preview: { kind: "flow", steps: ["Distance", "Fuel cost", "Profit and risk"] },
    architecture: {
      inputs: ["Route", "Freight and cost estimates"],
      processing: ["Look up published distance or apply override", "Calculate fuel cost"],
      model: ["Configurable business rules"],
      decision: ["Evaluate profit bands", "Flag high-risk factors"],
      output: ["Profit estimate", "Voyage recommendation"],
    },
    details: {
      dataset: "16 routes from NIMA Publication 151 (2001) and two Jebel Ali routes from TrustedDocks. The catalog records the source and distance of each leg.",
      featureEngineering: ["Calculates fuel and port cost ratios.", "Separates inputs requiring manual review from standard rule checks."],
      algorithms: ["Deterministic estimates", "Configurable risk thresholds"],
      challenges: "Estimation steps can fail independently, so the workflow exposes partial results and lets users supply missing values.",
      futureImprovements: "Add dated route alternatives for disruptions and compare the cost of diversions.",
    },
  },
  {
    id: "deskly",
    liveUrl: "https://rahul-live-tools.vercel.app/deskly/",
    hostedScope: "Select a status count to open that queue, check priority deadlines or export a backup. Team permissions and the audit log belong to the original application.",
    title: "Deskly",
    category: "Full-stack application",
    shortDescription: "Sort tickets by priority and quickly find open, waiting or overdue requests.",
    fullDescription: "A full-stack help desk with ticket assignment, internal notes, customer replies, search, role-based access, and ticket analytics.",
    impact: "Shows how support teams can move from a live queue to analytics and trace changes through an audit log.",
    tags: ["TypeScript", "Next.js", "Prisma"],
    metrics: [],
    githubUrl: "https://github.com/soulrahulrk/deskly",
    preview: { kind: "image", src: "/images/deskly.webp", alt: "Deskly dashboard with ticket analytics and support metrics" },
    architecture: {
      inputs: ["Support tickets", "Agent actions"],
      processing: ["Validate actions", "Enforce roles on the server"],
      model: ["Prisma data model", "Ticket analytics"],
      decision: ["Filter and sort", "Aggregate activity"],
      output: ["Ticket queues", "Audit log", "Reports"],
    },
    details: {
      dataset: "Seeded demonstration tickets, contacts, and support team members.",
      featureEngineering: ["Computes ticket trends and status counts from ticket records.", "Separates internal notes from customer-visible replies."],
      algorithms: ["Server-side search and pagination", "Role-based access control", "Audit logging"],
      challenges: "Permission checks and audit events need to stay consistent across ticket actions.",
      futureImprovements: "Expand keyboard and workflow testing for agents working through busy queues.",
    },
  },
{
  "id": "jobs",
    liveUrl: "https://rahul-live-tools.vercel.app/jobs/",
    hostedScope: "Review the original excerpts behind skill matches. Check application counts by stage and see which ones have been idle for a week. The app does not access Gmail or submit applications.",
  "title": "Jobfind",
  "category": "Job search",
  "shortDescription": "Compare skills against job requirements, download interview prompts and track applications by stage.",
  "fullDescription": "Compare a posting with your own skills, review experience and work-location signals, then save the result to an application tracker.",
  "impact": "The hosted version works with pasted postings and allows status changes, filtering and CSV export without linking an inbox.",
  "tags": [
    "Python",
    "Supabase",
    "React"
  ],
  "metrics": [
    {
      "label": "Application stages",
      "value": "5"
    }
  ],
  "githubUrl": "https://github.com/soulrahulrk/Jobfind",
  "preview": {
    "kind": "image",
    "src": "/previews/live-jobs.png",
    "alt": "Jobfind live workflow"
  },
  "architecture": {
    "inputs": [
      "Skills and job description"
    ],
    "processing": [
      "Identify phrases and common aliases"
    ],
    "model": [
      "Phrase and alias matching"
    ],
    "decision": [
      "Review skill coverage"
    ],
    "output": [
      "Saved application"
    ]
  },
  "details": {
    "dataset": "The user supplies the job descriptions and skill list. Only manually saved application details persist.",
    "featureEngineering": [
      "Count a skill and its aliases only once.",
      "Show the matched wording alongside requested skills."
    ],
    "algorithms": [
      "Phrase matching",
      "Row-level security"
    ],
    "challenges": "Coverage depends on wording. It cannot predict hiring decisions. Browser-bound storage has no account recovery.",
    "futureImprovements": "Test synonym matching against a labeled role and skill dataset."
  }
}
];
