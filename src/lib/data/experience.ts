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
    id: "grades-global",
    company: "Grades Global",
    role: "Data Science Intern",
    duration: "Jul–Aug 2024",
    description: "Built forecasting models and data pipelines, and turned the results into Power BI dashboards for business reporting.",
    achievements: [
      "Built forecasting models with Random Forest and XGBoost.",
      "Engineered data pipelines that processed more than 500,000 records.",
      "Built Power BI dashboards to track more than 40 KPIs.",
    ],
  },
  {
    id: "imarticus-learning",
    company: "Imarticus Learning",
    role: "Machine Learning Intern",
    duration: "Jul–Aug 2023",
    description: "Developed a customer churn model, worked on model CI/CD, and shared findings through visualizations.",
    achievements: [
      "Developed a machine learning model to predict customer churn.",
      "Implemented CI/CD pipelines for ML models.",
      "Presented technical findings through data visualizations.",
    ],
  },
];
