import type { ImageMedia, PortfolioMedia } from "@/types/media";

export interface ExperienceImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Experience {
  id: string;
  anchorId: string;
  stripName: string;
  title: string;
  company: string;
  dates: string;
  location?: string;
  logo?: ExperienceImage;
  media?: PortfolioMedia;
  secondaryMedia?: ImageMedia[];
  group: "Professional Experience" | "Student Teams & Research";
  result: string;
  projectId?: string;
  detailLabel: string;
  defaultBullets: [string, string];
  detailBullets: string[];
  techStack: string[];
  featuredTechnologies: string[];
}

// The timeline groups these records by professional or student/research experience.
// Add an approved standalone identity asset through logo when one is available.
export const experiences: Experience[] = [
  {
    "id": "exp-0",
    "anchorId": "experience-palitronica",
    "featuredTechnologies": ["Python", "scikit-learn", "xarray", "HDF5", "Azure Cosmos DB"],
    "group": "Professional Experience",
    "result": "Persisted fitted model state in HDF5 so anomaly models could run inference without retraining.",
    "stripName": "Palitronica",
    "title": "MLOps Engineering Intern",
    "company": "Palitronica Inc.",
    "dates": "May 2026 - August 2026",
    "location": "Waterloo, ON",
    "detailLabel": "Inference and recovery",
    "defaultBullets": [
      "Made trained RF anomaly detectors reusable by saving their fitted state in HDF5.",
      "Fixed split-and-merge inference failures that could lose labels, scores and coordinates. Added pytest coverage for those cases."
    ],
    "detailBullets": [
      "Shipped 10+ Python ML capabilities across model development, multidimensional inference, persistence, hyperparameter search and fault recovery.",
      "Root-caused multidimensional xarray/NumPy inference failures in Dockerized Linux pipelines and built configurable OOM/retry recovery with deterministic model tuning.",
      "Implemented KDE anomaly-detection and covariance-transfer modeling capabilities with robust covariance estimation and fitted-state persistence.",
      "Persisted fitted scikit-learn model state through HDF5 so models could be loaded for reproducible inference without unintended retraining.",
      "Fixed multidimensional split/recombine inference edge cases that could lose anomaly labels, scores, or non-dimensional coordinates, adding focused pytest regression coverage.",
      "Built configurable OOM/retry behavior and hardened child/parent failure handling for memory-constrained ML execution.",
      "Implemented deterministic Cartesian hyperparameter search and contributed to a broader search-strategy architecture while preserving backward compatibility.",
      "Worked on checkpointing and restart/recovery paths for long-running ML workloads, including abrupt child-process failure handling.",
      "Designed a human-in-the-loop agentic engineering workflow using custom Copilot agents, skills, repository context, scoped task plans, and validation gates.",
      "Investigated ML data-quality/reporting failures end-to-end, tracing inconsistencies across feature configuration, metrics, baseline selection, and downstream reporting rather than treating dashboard symptoms in isolation."
    ],
    "techStack": [
      "Python",
      "scikit-learn",
      "NumPy",
      "xarray",
      "SciPy",
      "pytest",
      "HDF5",
      "Azure Cosmos DB",
      "Docker",
      "Linux",
      "Git / GitHub"
    ]
  },
  {
    "id": "exp-5",
    "anchorId": "experience-watai",
    "featuredTechnologies": ["Python", "scikit-learn", "FastAPI", "PostgreSQL"],
    "group": "Student Teams & Research",
    "result": "Evaluated 12 market and sector models on point-in-time data to prevent look-ahead leakage.",
    "projectId": "insightpulse",
    "stripName": "WAT.ai",
    "title": "Machine Learning Engineer",
    "company": "WAT.ai — InsightPulse",
    "dates": "January 2026 - Present",
    "detailLabel": "Scenario modeling",
    "defaultBullets": [
      "Built the engine behind InsightPulse to compare eight macroeconomic shocks across 12 market and sector targets.",
      "Trained Ridge models on time-aligned data, built FastAPI and PostgreSQL services, and contributed market summaries with automated evaluation."
    ],
    "detailBullets": [
      "Built FastAPI/PostgreSQL services and LLM-generated market-state summaries with automated evaluation.",
      "Designed a scenario-modeling workflow where users apply hypothetical macroeconomic shocks and compare baseline, scenario, and incremental market effects over a 21-trading-day horizon.",
      "Built a 58-feature modeling matrix consisting of 8 shock values, 5 event-release flags, and 45 macro/market state features.",
      "Worked with macroeconomic and market data including FRED/ALFRED series, CPI, unemployment, GDP, PMI, rates, VIX, market indexes, sectors, commodities, and currency data.",
      "Designed event-aware sampling around macroeconomic release dates instead of treating every market date identically.",
      "Constructed 12 forward-looking targets covering market/sector returns and 10-year Treasury yield movement.",
      "Built point-in-time feature and validation logic so information released after a prediction date could not leak into model training.",
      "Used chronological/purged walk-forward evaluation rather than random train/test splits for time-series forecasting.",
      "Trained Ridge baselines across the 12 targets and evaluated directional accuracy, MAE, and R².",
      "Designed a scenario-modeling workflow that compares baseline and hypothetical market effects across a 21-trading-day horizon.",
      "Built FastAPI/PostgreSQL application services around scenario workflows and contributed LLM-generated market-state summaries with automated evaluations."
    ],
    "techStack": [
      "Python",
      "scikit-learn",
      "FastAPI",
      "PostgreSQL",
      "Pandas",
      "NumPy",
      "FRED / ALFRED",
      "yfinance"
    ]
  },
  {
    "id": "exp-4",
    "anchorId": "experience-vip",
    "featuredTechnologies": ["Google Earth Engine", "AlphaEarth", "ESA WorldCover", "scikit-learn"],
    "group": "Student Teams & Research",
    "result": "Evaluated urban land-cover classification across three regions using 64-dimensional satellite embeddings.",
    "projectId": "geospatial-ai",
    "stripName": "Vision & Image Processing Lab",
    "title": "Geospatial AI Research Assistant",
    "company": "Vision and Image Processing Lab",
    "dates": "January 2026 - Present",
    "location": "Waterloo, ON",
    "detailLabel": "Sampling and evaluation",
    "defaultBullets": [
      "Tested whether satellite embeddings could distinguish urban from non-urban land in three regions.",
      "Sampled roughly 13,000 locations per region in Google Earth Engine. A KMeans baseline on 64-dimensional AlphaEarth embeddings reached 86.2–96.8% accuracy on held-out locations."
    ],
    "detailBullets": [
      "Investigated whether pretrained AlphaEarth satellite embeddings contain recoverable land-cover semantics without training a remote-sensing foundation model from scratch.",
      "Used Google Earth Engine's annual AlphaEarth embedding collection, where each sampled location is represented by a 64-dimensional embedding.",
      "Paired the embeddings with ESA WorldCover labels and converted the experiment into an urban/built-up versus non-urban classification problem.",
      "Built reusable region/ROI handling so the same experiment could run across Waterloo, Dubai, and Chernobyl/Pripyat.",
      "Sampled approximately 10K training and 3K evaluation examples per region.",
      "Implemented KMeans with deterministic configuration and mapped clusters to semantic classes using training labels only, avoiding leakage from evaluation labels.",
      "Evaluated results using accuracy, F1, IoU/Jaccard, and confusion matrices.",
      "Achieved:",
      "Waterloo: 86.2% accuracy",
      "Dubai: 91.5% accuracy",
      "Chernobyl/Pripyat: 96.8% accuracy",
      "Produced reproducible artifacts including metrics tables, cluster mappings, evaluation predictions, and confusion matrices."
    ],
    "techStack": [
      "Python",
      "Google Earth Engine",
      "AlphaEarth / AlphaEarth Foundations",
      "ESA WorldCover",
      "scikit-learn",
      "KMeans",
      "Pandas",
      "NumPy",
      "Matplotlib"
    ],
    "media": {
      "src": "/vip.jpg",
      "previewSrc": "/vip-preview.webp",
      "alt": "Satellite embedding imagery across varied landscapes",
      "caption": "Satellite embedding reference imagery across varied landscapes",
      "width": 1440,
      "height": 810
    },
    "secondaryMedia": [
      {
        "src": "/vip2.webp",
        "alt": "Diagram showing a global embedding field, embedding axes, and a 64-dimensional embedding vector",
        "caption": "AlphaEarth embedding representation — reference diagram",
        "width": 1364,
        "height": 599
      }
    ]
  },
  {
    "id": "exp-1",
    "anchorId": "experience-unity",
    "featuredTechnologies": ["PyTorch", "MMDetection", "MMEngine", "COCO"],
    "group": "Professional Experience",
    "result": "Automated ultrasound segmentation evaluation against clinician masks, saving over 15 hours of manual work per week.",
    "stripName": "Unity Health Toronto",
    "title": "Computer Vision Research Intern",
    "company": "Unity Health Toronto / TUPIL",
    "dates": "August 2025 - December 2025",
    "location": "Toronto, ON",
    "detailLabel": "Masks and evaluation",
    "defaultBullets": [
      "Saved 15+ hours of evaluation work each week by comparing ultrasound segmentations with clinician masks automatically.",
      "Fine-tuned a SAM-based model for ICU diaphragm segmentation, improving segmentation performance by 70%. Evaluated predictions with IoU, Dice and mAP."
    ],
    "detailBullets": [
      "Built Python utilities for RF ultrasound processing, image enhancement, and visualization.",
      "Curated segmentation datasets from raw ICU ultrasound frames and clinician-created ground-truth masks.",
      "Converted clinician masks into COCO annotations and generated point/box prompts for SAM-based segmentation workflows.",
      "Built repeatable evaluation tooling around IoU, Dice, and mAP rather than evaluating model outputs manually.",
      "Used PyTorch, MMDetection, and MMEngine to support model evaluation and experimentation.",
      "Developed NumPy/Pandas/Matplotlib utilities for RF ultrasound signal processing, frame enhancement, analysis, and GUI visualization.",
      "Worked in a healthcare research environment where model outputs were evaluated against clinician-generated ground truth."
    ],
    "techStack": [
      "Python",
      "PyTorch",
      "SAM-based segmentation",
      "MMDetection",
      "MMEngine",
      "COCO",
      "NumPy",
      "Pandas",
      "Matplotlib"
    ],
    "media": {
      "kind": "video",
      "src": "/ultrasam.mp4",
      "previewSrc": "/ultrasam-preview.mp4",
      "poster": "/ultrasam-poster.webp",
      "alt": "Side-by-side manual and computer-vision diaphragm segmentation on ultrasound frames",
      "caption": "Manual vs computer-vision ultrasound segmentation",
      "width": 1800,
      "height": 600
    }
  },
  {
    "id": "exp-2",
    "anchorId": "experience-untether",
    "featuredTechnologies": ["Python", "Pandas", "XML", "SCP/SFTP"],
    "group": "Professional Experience",
    "result": "Automated over 40 hours of weekly log processing across 2,000+ AI accelerator logs and more than ten formats.",
    "stripName": "Untether AI",
    "title": "Software Engineer Intern",
    "company": "Untether AI",
    "dates": "January 2025 - April 2025",
    "location": "Toronto, ON",
    "detailLabel": "Log processing and validation",
    "defaultBullets": [
      "Automated 40+ hours of weekly chip-log processing with a Python and Pandas pipeline.",
      "Normalized 2,000+ accelerator logs across 10+ formats. Built yield analytics for 200+ test types and XML validation for 100+ test definitions."
    ],
    "detailBullets": [
      "Automated collection, parsing, normalization, and analysis of hardware/AI-accelerator logs that previously required substantial manual work.",
      "Supported 2,000+ logs across 10+ changing/legacy log formats and firmware contexts.",
      "Used Python and Pandas to convert heterogeneous logs into structured data suitable for engineering analysis.",
      "Worked with remote log-transfer workflows using SCP/SFTP as part of the automation pipeline.",
      "Built analytics used to investigate yield across 200+ hardware test types.",
      "Developed XML schema/data validation around 100+ test definitions to detect malformed or inconsistent inputs before downstream analysis.",
      "Built tooling intended for use by engineers rather than one-off analysis notebooks."
    ],
    "techStack": [
      "Python",
      "Pandas",
      "XML",
      "SCP/SFTP",
      "Paramiko",
      "ETL/data-processing tooling",
      "GUI tooling"
    ],
    "media": {
      "src": "/untether.jpg",
      "previewSrc": "/untether-preview.webp",
      "alt": "Untether AI accelerator chip",
      "caption": "Untether AI accelerator chip",
      "width": 1580,
      "height": 1606
    }
  },
  {
    "id": "exp-3",
    "anchorId": "experience-iko",
    "featuredTechnologies": ["Node.js", "SQL", "BigQuery", "Looker Studio"],
    "group": "Professional Experience",
    "result": "Improved parts search across 35+ plants, cutting search time by 30%.",
    "stripName": "IKO",
    "title": "Software Reliability Engineer Intern",
    "company": "IKO Industries Ltd.",
    "dates": "April 2024 - August 2024",
    "location": "Brampton, ON",
    "detailLabel": "Parts search and data quality",
    "defaultBullets": [
      "Cut spare-parts search time by 30% across 35+ manufacturing plants.",
      "Improved the existing Node.js search tool using BigQuery data from 1,000+ daily searches. Automating 25+ data-entry workflows reduced input errors by 80%."
    ],
    "detailBullets": [
      "Built SQL/BigQuery analytics to understand search and spare-parts usage across a multi-plant industrial environment.",
      "Improved an existing internal spare-parts search workflow rather than building the search system from scratch.",
      "Worked with Node.js/JavaScript search logic and SQL/BigQuery data across 35+ manufacturing plants.",
      "Analyzed more than 1,000 daily search interactions to identify usage patterns and support reliability/spare-parts decisions.",
      "Built analytics and reporting workflows using BigQuery and Looker Studio.",
      "Automated 25+ repetitive data-entry workflows to reduce manual work and improve data quality.",
      "Reduced input errors by 80% through automation and validation improvements."
    ],
    "techStack": [
      "JavaScript",
      "Node.js",
      "SQL",
      "BigQuery",
      "Looker Studio",
      "Git"
    ],
    "media": {
      "src": "/iko.jpg",
      "alt": "Exterior of an IKO industrial facility with processing equipment and the IKO sign",
      "caption": "IKO facility exterior",
      "width": 1080,
      "height": 675
    }
  }
];
