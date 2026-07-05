export type Project = {
  title: string;
  description: string;
  highlights: string[];
  tags: string[];
  category: string;
  github: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    title: "Financial Report RAG",
    description:
      "Interactive question-answering system that lets non-expert investors ask plain-English questions about corporate 10-K filings, powered by retrieval-augmented generation.",
    highlights: [
      "69.5% accuracy across 20 questions on four 10-K filings",
      "ChromaDB vector search + FlashRank re-ranking",
      "Deployed live on Streamlit Cloud",
    ],
    tags: ["ChromaDB", "Gemini 2.5 Flash", "FlashRank", "Streamlit", "PyMuPDF"],
    category: "RAG / LLM",
    github: "https://github.com/sieduck/Financial-Report-RAG",
    demo: "https://sieduckfinancialrag.streamlit.app",
  },
  {
    title: "Sports Arbitrage with Embeddings",
    description:
      "Detects guaranteed-profit betting arbitrage by scraping Sportsbet and PointsBet APIs, then matching semantically similar markets across bookmakers with NLP embeddings.",
    highlights: [
      "Sentence-BERT embeddings (stsb-distilroberta-base-v2)",
      "Cosine similarity for cross-bookmaker market matching",
      "Implied-probability arbitrage detection",
    ],
    tags: ["Sentence Transformers", "Python", "NLP", "Web Scraping"],
    category: "NLP",
    github: "https://github.com/sieduck/sports-arbitrage-with-embeddings",
  },
  {
    title: "Vehicle Accident Analysis",
    description:
      "Statistical analysis of Victorian road crash data investigating whether vehicle-related factors correlate with accident severity, using ML and hypothesis testing.",
    highlights: [
      "Decision tree regressors with cross-validation",
      "Feature importance & R² driven findings",
      "Surfaced brand-level safety patterns in the data",
    ],
    tags: ["scikit-learn", "pandas", "Seaborn", "Jupyter"],
    category: "Data Analysis",
    github: "https://github.com/sieduck/vehicle-accident-analysis",
  },
];
