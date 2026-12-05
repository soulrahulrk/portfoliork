export interface Experience {
  id: string;
  company: string;
  role: string;
  duration: string;
  description: string;
  achievements: string[];
}

export const experience: Experience[] = [
  {
    id: "civicminds",
    company: "CivicMinds",
    role: "Business Research Associate",
    duration: "Oct 2026–Present",
    description: "Build LLM applications, retrieval pipelines, and AI backend services.",
    achievements: [
      "Develop LLM applications and agent workflows with LangChain and LangGraph.",
      "Build RAG pipelines and integrations with FastAPI, vector databases, and external APIs.",
    ],
  },
  {
    id: "99marketingservices",
    company: "99MarketingServices",
    role: "Python Developer",
    duration: "May–Oct 2026",
    description: "Built Python backend services, REST APIs, and internal automation.",
    achievements: [
      "Developed Python services and REST APIs for automation workflows.",
      "Integrated databases and improved application reliability through debugging.",
    ],
  },
  {
    id: "wooplix-technology",
    company: "Wooplix Technology",
    role: "AI Engineer Intern",
    duration: "Jul–Sep 2023 and Jul–Sep 2024",
    description: "Worked on machine learning, LLM applications, and semantic search.",
    achievements: [
      "Built machine learning models and RAG pipelines using Python and LangChain.",
      "Worked on data preparation, model evaluation, and API integration.",
    ],
  },
];
