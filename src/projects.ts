export interface Project {
  id: string;
  kicker: string;
  title: string;
  summary: string;
  result: string;
  tags: string[];
  demo: string;
  code: string;
  hue: number;
}

const GH = "https://github.com/SukhjeetxSingh";

export const projects: Project[] = [
  {
    id: "mis",
    kicker: "Healthcare operations",
    title: "Automated MIS Reporting",
    summary:
      "Consolidates six system exports into one reconciled daily report, with role-based views for each management level.",
    result: "Reporting time cut from about 4 hours to under 10 minutes.",
    tags: ["Python", "pandas", "Streamlit", "PostgreSQL"],
    demo: "https://clinic-ops-app-demo.streamlit.app/",
    code: `${GH}/clinic-ops-hub-demo`,
    hue: 215,
  },
  {
    id: "forms",
    kicker: "Document AI",
    title: "Handwritten Form Extractor",
    summary:
      "Reads photos, ZIPs and scanned PDFs of check-up forms with open-source vision models and exports one Excel row per form.",
    result: "Doubtful values are flagged for human review.",
    tags: ["Python", "Qwen vision", "Colab", "Excel"],
    demo: "https://form-extractor-demo.streamlit.app/",
    code: `${GH}/form-extractor-demo`,
    hue: 280,
  },
  {
    id: "pharmacy",
    kicker: "Workflow automation",
    title: "Stock Request Approval Portal",
    summary:
      "Staff raise stock requests and a head approves them in place, backed by Postgres with an automated keep-alive.",
    result: "Replaces chat messages and paper slips with one audit trail.",
    tags: ["Streamlit", "Supabase", "PostgreSQL"],
    demo: "https://YOUR-PORTAL-DEMO.streamlit.app",
    code: `${GH}/YOUR-PORTAL-DEMO-REPO`,
    hue: 160,
  },
  {
    id: "aml",
    kicker: "Financial compliance",
    title: "AML Audit Intelligence Suite",
    summary:
      "A four-agent pipeline that flags anomalies, classifies risk and drafts case narratives, with a human in the loop.",
    result: "Manual review time cut by 50%.",
    tags: ["Python", "OpenAI API", "Multi-agent", "plotly"],
    demo: "https://YOUR-AML-DEMO.streamlit.app",
    code: `${GH}/fin-audit-intelligence-suite`,
    hue: 20,
  },
  {
    id: "rag",
    kicker: "GenAI",
    title: "NASA Mission Intelligence RAG",
    summary:
      "Answers questions about Apollo 11, Apollo 13 and Challenger from real transcripts, with retrieval quality measured by RAGAS.",
    result: "Retrieval tuned and benchmarked, not guessed.",
    tags: ["ChromaDB", "OpenAI API", "RAGAS", "Streamlit"],
    demo: "https://YOUR-RAG-DEMO.streamlit.app",
    code: `${GH}/NASA-Mission-Intelligence-RAG-Based-Chat-System`,
    hue: 340,
  },
];
