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
  hostedScope?: string;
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
    id: "qwen3-fine-tuning",
    title: "Qwen3-8B LLM Fine-Tuning Pipeline",
    category: "LLM engineering",
    shortDescription: "Prepares multilingual training data, fine-tunes Qwen3-8B with QLoRA, and evaluates and exports the model for serving.",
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
    title: "Jack — RAG-Powered AI Assistant",
    category: "Retrieval-augmented generation",
    shortDescription: "Answers sci-fi questions locally using FAISS retrieval over roughly 3,600 titles and 18,000 semantic chunks.",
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
    hostedScope: "Review suggested columns, identify duplicate rows and download a report of invalid contact fields. The hosted importer uses rules. Paid model providers remain optional in the original build.",
    title: "AI-Powered CSV Importer — GrowEasy CRM",
    category: "LLM application",
    shortDescription: "Maps unfamiliar lead CSVs to a CRM schema, with a preview, live progress, and a local mock provider.",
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
    shortDescription: "Uses semantic search and an LLM to rank assessments for a job description.",
    fullDescription: "A recommendation prototype that accepts a job description or natural-language query, retrieves likely matches from the SHL catalog, and re-ranks them with an LLM. Results are available through FastAPI and Streamlit.",
    impact: "Documents the retrieval pipeline and evaluates top-ten recommendations with Mean Recall@10.",
    tags: ["Python", "FastAPI", "Streamlit", "sentence-transformers"],
    metrics: [{ label: "Catalog entries", value: "377" }, { label: "Mean Recall@10 reported", value: "22.11%" }],
    githubUrl: "https://github.com/soulrahulrk/shl-recommendation-engine-Description-SHL-Assessment-Recommendation-Engine",
    preview: { kind: "flow", steps: ["Job description", "Semantic search", "LLM re-ranking"] },
    architecture: {
      inputs: ["Job description", "Assessment catalog"],
      processing: ["Encode the query", "Retrieve similar assessments"],
      model: ["MiniLM embeddings", "LLM re-ranking"],
      decision: ["Rank candidates"],
      output: ["Assessment names", "Catalog links"],
    },
    details: {
      dataset: "377 Individual Test Solutions from the SHL catalog and a labeled benchmark for evaluation.",
      featureEngineering: ["Embeds assessment text and job queries in the same vector space.", "Passes retrieved candidates to the re-ranker."],
      algorithms: ["Semantic retrieval", "LLM re-ranking", "Mean Recall@10"],
      challenges: "Role descriptions vary in length and specificity, and can require a mix of technical and behavioral assessments.",
      futureImprovements: "Compare retrieval and re-ranking variants on a larger labeled query set.",
    },
  },
  {
    id: "ipl-prediction",
    liveUrl: "https://rahul-live-tools.vercel.app/ipl/",
    hostedScope: "The live first-innings model uses completed overs, runs and wickets. It averaged 14.8 runs of error across 142 held-out matches. Over-specific ranges covered 1,701 of 2,096 eligible score updates. The tool flags inputs beyond the training data.",
    title: "IPL Prediction",
    category: "Predictive modeling",
    shortDescription: "Projects IPL innings totals and live win probabilities from ball-by-ball cricket data.",
    fullDescription: "A cricket prediction project with live innings projections, win probabilities, and uncertainty estimates. It also offers pre-match predictions, a Flask API, and a Streamlit analysis dashboard.",
    impact: "The saved run missed the target of 17.5 runs mean absolute error. The replay shows how the estimates changed during individual innings.",
    tags: ["Python", "XGBoost", "scikit-learn", "Flask"],
    metrics: [{ label: "Held-out innings MAE", value: "18.60 runs" }, { label: "Held-out win accuracy", value: "60.58%" }, { label: "Held-out Brier score", value: "0.2473" }],
    githubUrl: "https://github.com/soulrahulrk/ipl-prediction",
    preview: { kind: "metric", value: "18.60", label: "Runs MAE on held-out innings" },
    architecture: {
      inputs: ["Cricsheet ball-by-ball data", "Current match state"],
      processing: ["Create match-state features", "Prepare historical splits"],
      model: ["XGBoost score model", "Calibrated histogram gradient boosting for wins"],
      decision: ["Calibrate probabilities", "Estimate uncertainty"],
      output: ["Innings projection", "Win probability", "Flask API"],
    },
    details: {
      dataset: "Cricsheet IPL ball-by-ball records, split into training, calibration, and held-out evaluation sets.",
      featureEngineering: ["Transforms ball-by-ball events into match-state features.", "Uses separate prediction workflows for live and pre-match estimates."],
      algorithms: ["Entity embeddings", "Gradient-boosted trees", "Isotonic calibration"],
      challenges: "Beyond predicting winners, live probabilities need to reflect uncertainty as match conditions change.",
      futureImprovements: "Track calibration and score errors by innings phase across future seasons.",
    },
  },
  {
    id: "placement-llm",
    title: "College Placement Intelligence",
    category: "Decision support",
    shortDescription: "A placement analytics prototype for eligibility scoring, company matching, and explanations.",
    fullDescription: "A prototype for engineering college placement teams that evaluates eligibility and placement risks, then explains candidate rankings using academic and skills data.",
    impact: "Surfaces the rules and factors behind rankings so placement teams can review them.",
    tags: ["Python", "Streamlit", "Pydantic"],
    metrics: [],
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
    shortDescription: "Estimates maritime voyage costs, profitability, and risk using configurable rules.",
    fullDescription: "A FastAPI project that turns route inputs, fuel costs, and port fees into voyage economics and risk categories. It documents how estimates are calculated and supports manual inputs when a tool fails.",
    impact: "Makes the reasons behind a voyage recommendation visible and provides a path for manual review.",
    tags: ["Python", "FastAPI", "MCP-style orchestration"],
    metrics: [],
    githubUrl: "https://github.com/soulrahulrk/AI-Voyage-Estimation-Decision-System",
    preview: { kind: "flow", steps: ["Distance", "Fuel cost", "Profit and risk"] },
    architecture: {
      inputs: ["Route", "Freight and cost estimates"],
      processing: ["Estimate distance", "Calculate fuel cost"],
      model: ["Configurable business rules"],
      decision: ["Evaluate profit bands", "Flag high-risk factors"],
      output: ["Profit estimate", "Voyage recommendation"],
    },
    details: {
      dataset: "Route inputs and cost assumptions including fuel, port fees, and freight.",
      featureEngineering: ["Calculates fuel and port cost ratios.", "Separates inputs requiring manual review from standard rule checks."],
      algorithms: ["Deterministic estimates", "Configurable risk thresholds"],
      challenges: "Estimation steps can fail independently, so the workflow exposes partial results and lets users supply missing values.",
      futureImprovements: "Validate route and cost assumptions with live port and distance data.",
    },
  },
  {
    id: "deskly",
    liveUrl: "https://rahul-live-tools.vercel.app/deskly/",
    hostedScope: "Filter personal tickets by stage or priority, export matches and restore a backup on another device. Team roles and the full audit log are part of the original application.",
    title: "Deskly",
    category: "Full-stack application",
    shortDescription: "A keyboard-friendly help desk with ticket queues, analytics, and a reviewable audit log.",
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
  "id": "sms",
    liveUrl: "https://rahul-live-tools.vercel.app/sms/",
    hostedScope: "Messages are processed in memory. Remove codes and identifying details before checking.",
  "title": "Signal check",
  "category": "Text classification",
  "shortDescription": "Check a redacted text for spam and see which words influenced the score.",
  "fullDescription": "I trained a small text classifier in Colab and exported the vocabulary, IDF values and model weights as JSON. A Python endpoint scores the message and explains the strongest word contributions.",
  "impact": "Of 1,032 test messages, the live classifier scored 1,019 and withheld a score for 13. It caught 121 of 128 spam texts and flagged six legitimate messages.",
  "tags": [
    "Python",
    "scikit-learn",
    "TF-IDF"
  ],
  "metrics": [
    {
      "label": "Spam F1",
      "value": "0.949"
    },
    {
      "label": "Keyword F1",
      "value": "0.558"
    },
    {
      "label": "Recall",
      "value": "94.5%"
    }
  ],
  "githubUrl": "https://github.com/soulrahulrk/rahul-live-tools",
  "preview": {
    "kind": "image",
    "src": "/previews/live-sms.png",
    "alt": "Signal check live workflow"
  },
  "architecture": {
    "inputs": [
      "Redacted SMS"
    ],
    "processing": [
      "Normalize and tokenize"
    ],
    "model": [
      "TF-IDF and logistic regression"
    ],
    "decision": [
      "Inspect weighted terms"
    ],
    "output": [
      "Score and coverage"
    ]
  },
  "details": {
    "dataset": "UCI SMS Spam Collection by Almeida and Hidalgo. After deduplication the dataset contained 5,159 messages.",
    "featureEngineering": [
      "Fit the vocabulary on training examples only.",
      "Require two known words and at least 30% vocabulary coverage before scoring."
    ],
    "algorithms": [
      "TF-IDF",
      "Logistic regression"
    ],
    "challenges": "The historical English corpus misses contemporary campaigns and other languages. A low spam score cannot establish trust.",
    "futureImprovements": "Evaluate with newer, multilingual data grouped by campaign."
  }
},
{
  "id": "demand",
    liveUrl: "https://rahul-live-tools.vercel.app/demand/",
    hostedScope: "Upload a dated CSV or enter consecutive counts. Download the daily backtest to inspect errors. With 28 days, the app selects a method and shows a range based on previous errors.",
  "title": "Day ahead",
  "category": "Demand forecasting",
  "shortDescription": "Estimate tomorrow’s demand and compare three methods against your recent counts.",
  "fullDescription": "Enter consecutive daily counts to compare a learned forecast with yesterday and the same weekday last week. With 28 days of data, the tool selects the method with the smallest recent error.",
  "impact": "Across 147 test days, average absolute error was 878 rentals for repeating yesterday, 807 for the learned blend and 800 for the live selection rule. The historical range covered 107 days.",
  "tags": [
    "Python",
    "Ridge regression",
    "Time series"
  ],
  "metrics": [
    {
      "label": "Model MAE",
      "value": "807"
    },
    {
      "label": "Previous day",
      "value": "878"
    },
    {
      "label": "Previous week",
      "value": "1,195"
    }
  ],
  "githubUrl": "https://github.com/soulrahulrk/rahul-live-tools",
  "preview": {
    "kind": "image",
    "src": "/previews/live-demand.png",
    "alt": "Day ahead live workflow"
  },
  "architecture": {
    "inputs": [
      "Daily counts"
    ],
    "processing": [
      "Build lagged features"
    ],
    "model": [
      "Positive ridge weights"
    ],
    "decision": [
      "Compare rolling errors"
    ],
    "output": [
      "Next-day estimate"
    ]
  },
  "details": {
    "dataset": "UCI Bike Sharing by Hadi Fanaee-T. Daily Capital Bikeshare rentals in Washington, DC from 2011 to 2012.",
    "featureEngineering": [
      "Use only earlier observations for each forecast.",
      "Normalize coefficients to make the forecast scale with supplied counts."
    ],
    "algorithms": [
      "Positive ridge",
      "Rolling backtest"
    ],
    "challenges": "Weather, holidays and inventory shortages are unobserved. Results on rental demand may not transfer to other businesses.",
    "futureImprovements": "Measure performance on independent retail and staffing series."
  }
},
{
  "id": "jobs",
    liveUrl: "https://rahul-live-tools.vercel.app/jobs/",
    hostedScope: "See which phrases match each skill, including common aliases. Save applications in a private queue and transfer them with a backup. The app does not access Gmail or submit applications.",
  "title": "Jobfind",
  "category": "Job search",
  "shortDescription": "Check which skills appear in a job description and track the application in a private queue.",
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
