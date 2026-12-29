import type { ImageMedia, PortfolioMedia } from "@/types/media";

export interface ExperienceImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

interface ExperienceBase {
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
}

export type Experience = ExperienceBase & ({
  incoming: true;
  defaultBullets: [string];
} | {
  incoming?: false;
  emphasis: string;
  projectId?: string;
  contributionUrl?: string;
  detailLabel: string;
  defaultBullets: [string, string];
  notes: { topic: string; text: string }[];
  techStack: string[];
});

// The timeline groups these records by professional or student/research experience.
// Add an approved standalone identity asset through logo when one is available.
export const experiences: Experience[] = [
  {
    id: "exp-verily",
    anchorId: "experience-verily",
    group: "Professional Experience",
    stripName: "Verily",
    title: "Incoming Applied AI Scientist Intern",
    company: "Verily",
    dates: "January 2027 - April 2027",
    location: "Waterloo, ON",
    incoming: true,
    defaultBullets: [
      "Joining Verily’s Applied AI & Data Science team to develop intelligent agents and machine learning systems for healthcare applications."
    ]
  },
  {
    id: "exp-0",
    anchorId: "experience-palitronica",
    group: "Professional Experience",
    stripName: "Palitronica",
    title: "MLOps Engineering Intern",
    company: "Palitronica Inc.",
    logo: { src: "/palitronica-wordmark.png", alt: "", width: 1350, height: 208 },
    dates: "May 2026 - August 2026",
    location: "Waterloo, ON",
    detailLabel: "Models and infrastructure",
    defaultBullets: [
      "Shipped 10+ capabilities across Python-based ML infrastructure for RF anomaly detection, spanning model development, inference, hyperparameter optimization and failure recovery.",
      "Resolved multidimensional inference failures in xarray and NumPy, preserving anomaly labels, scores and coordinates across split-and-merge operations with pytest regression coverage."
    ],
    notes: [
      {
        topic: "Anomaly detection models",
        text: "Implemented kernel density estimation and covariance-transfer models, extending the framework with robust and regularized covariance estimators."
      },
      {
        topic: "Model persistence",
        text: "Serialized fitted scikit-learn models through HDF5 and integrated versioned publishing with Azure Cosmos DB, enabling inference without retraining."
      },
      {
        topic: "Fault tolerance and optimization",
        text: "Implemented deterministic Cartesian hyperparameter search, checkpoint recovery and retry handling for memory-constrained Linux workers."
      },
      {
        topic: "Testing and validation",
        text: "Validated KDE model fitting, prediction, serialization and restoration through 24 unit tests and 2 functional tests. Verified numerical consistency when porting a covariance-transfer algorithm from MATLAB to Python."
      },
      {
        topic: "Agentic development",
        text: "Designed a human-reviewed GitHub Copilot workflow that translates engineering tickets and repository context into implementation plans with validation checkpoints."
      }
    ],
    techStack: ["Python", "scikit-learn", "NumPy", "xarray", "pytest", "HDF5", "Azure Cosmos DB", "Docker", "Linux"],
    emphasis: "10+ capabilities"
  },
  {
    id: "exp-1",
    anchorId: "experience-unity",
    group: "Professional Experience",
    stripName: "Unity Health Toronto",
    title: "Computer Vision Research Intern",
    company: "Unity Health Toronto / TUPIL",
    dates: "August 2025 - December 2025",
    location: "Toronto, ON",
    detailLabel: "Data and evaluation",
    defaultBullets: [
      "Automated ICU diaphragm ultrasound segmentation evaluation using PyTorch, MMDetection and MMEngine, saving 15+ hours of manual evaluation each week.",
      "Fine-tuned a SAM-based model for diaphragm segmentation using clinician-annotated ultrasound images and dynamically generated point and bounding-box prompts."
    ],
    notes: [
      {
        topic: "Dataset engineering",
        text: "Converted raw ultrasound frames and clinician-annotated masks into COCO-compatible datasets using Python and OpenCV."
      },
      {
        topic: "Experimental evaluation",
        text: "Developed an automated evaluation pipeline measuring Dice coefficient, Intersection over Union and mean Average Precision against clinician annotations."
      },
      {
        topic: "Ultrasound signal processing",
        text: "Developed NumPy, Pandas and Matplotlib utilities to process raw RF ultrasound signals, enhance reconstructed frames and visualize results through a graphical interface."
      }
    ],
    techStack: ["Python", "PyTorch", "OpenCV", "MMDetection", "MMEngine", "NumPy", "COCO"],
    media: {
      kind: "video",
      src: "/ultrasam.mp4",
      previewSrc: "/ultrasam-preview.mp4",
      poster: "/ultrasam-poster.webp",
      alt: "Side-by-side manual and computer-vision diaphragm segmentation on ultrasound frames",
      caption: "Manual vs computer-vision ultrasound segmentation",
      width: 1800,
      height: 600
    },
    emphasis: "15+ hours"
  },
  {
    id: "exp-2",
    anchorId: "experience-untether",
    group: "Professional Experience",
    stripName: "Untether AI",
    title: "Software Engineer Intern",
    company: "Untether AI",
    dates: "January 2025 - April 2025",
    location: "Toronto, ON",
    detailLabel: "Log processing and validation",
    defaultBullets: [
      "Reduced accelerator log parsing and analytics extraction from 4 days to under 1 minute by developing a Python ETL pipeline supporting 2,000+ test logs across 10+ formats.",
      "Built a reusable XML schema validation library covering 100+ test definitions, preventing malformed data from entering downstream analytics."
    ],
    notes: [
      {
        topic: "Remote data collection",
        text: "Automated log retrieval and synchronization from Linux-based accelerator testing systems using SCP and SFTP."
      },
      {
        topic: "Data engineering",
        text: "Standardized legacy and firmware-dependent log formats into a common Pandas representation, automating over 40 hours of manual work weekly."
      },
      {
        topic: "Chip-yield analytics",
        text: "Developed an interactive GUI enabling engineers to investigate accelerator performance and compare yield across 200+ test types."
      }
    ],
    techStack: ["Python", "Pandas", "NumPy", "Matplotlib", "XML", "SCP/SFTP", "Linux"],
    media: {
      src: "/untether.jpg",
      previewSrc: "/untether-preview.webp",
      alt: "Untether AI accelerator chip",
      caption: "Untether AI accelerator chip",
      width: 1580,
      height: 1606
    },
    emphasis: "4 days to under 1 minute"
  },
  {
    id: "exp-3",
    anchorId: "experience-iko",
    group: "Professional Experience",
    stripName: "IKO",
    title: "Corporate Reliability Engineer Intern",
    company: "IKO Industries Ltd.",
    dates: "April 2024 - August 2024",
    location: "Brampton, ON",
    detailLabel: "Parts search and data quality",
    defaultBullets: [
      "Improved spare-parts standardization by 30% across 35+ manufacturing plants by optimizing a Node.js search application.",
      "Automated 25+ manual data-entry tasks, reducing input errors by 80%."
    ],
    notes: [
      {
        topic: "Search optimization",
        text: "Analyzed 1,000+ daily search interactions using SQL and BigQuery to identify usage patterns and improve spare-parts search functionality."
      },
      {
        topic: "Business intelligence",
        text: "Developed Looker Studio dashboards connected to BigQuery to support spare-parts management and manufacturing reliability decisions."
      },
      {
        topic: "Workflow automation",
        text: "Developed VBA automation to reduce repetitive administrative work and improve data consistency."
      }
    ],
    techStack: ["JavaScript", "Node.js", "SQL", "BigQuery", "Looker Studio", "VBA"],
    media: {
      src: "/iko.jpg",
      alt: "Exterior of an IKO industrial facility with processing equipment and the IKO sign",
      caption: "IKO facility exterior",
      width: 1080,
      height: 675
    },
    emphasis: "standardization by 30%"
  },
  {
    id: "exp-5",
    anchorId: "experience-watai",
    group: "Student Teams & Research",
    projectId: "insightpulse",
    media: {
      src: "/cross-asset-correlation.png",
      alt: "InsightPulse compares normalized S&P 500 and gold prices and reports a daily return correlation of 0.50.",
      caption: "InsightPulse · S&P 500 and gold over 63 shared trading sessions",
      width: 1920,
      height: 1140
    },
    contributionUrl: "https://github.com/SharanyaBasu/InsightPulse/commit/ab78184da5f740933886b99473fde726fa428a07",
    stripName: "WAT.ai",
    title: "Machine Learning Engineer",
    company: "WAT.ai",
    dates: "January 2026 - Present",
    detailLabel: "Backend and ML infrastructure",
    defaultBullets: [
      "Designed a financial scenario modeling engine spanning 12 forecasting targets, with point-in-time feature engineering and temporal validation to prevent look-ahead leakage.",
      "Migrated the backend from SQLite to PostgreSQL and integrated FastAPI inference services with validated market-state snapshots, preventing predictions on stale or incompatible data."
    ],
    notes: [
      {
        topic: "Data engineering",
        text: "Contributed to ingestion pipelines integrating Yahoo Finance, FRED, Finnhub and CoinGecko, processing over 13,000 macroeconomic records in a documented ingestion run."
      },
      {
        topic: "Backend infrastructure",
        text: "Refactored data ingestion and service logic using SQLAlchemy and Supabase, separating external data refresh operations from inference requests."
      },
      {
        topic: "Reliability and testing",
        text: "Implemented safeguards and automated tests covering transaction rollback, failed refreshes, snapshot validation and missing model inputs."
      },
      {
        topic: "ML infrastructure",
        text: "Specified and validated a reloadable model bundle with a fixed feature schema, enabling inference without retraining or accessing historical training data."
      },
      {
        topic: "Generative AI",
        text: "Designed a structured market-summary workflow using Gemini, grounding generated commentary in calculated market indicators and schema-constrained responses."
      }
    ],
    techStack: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Supabase", "scikit-learn", "Pandas", "NumPy", "Gemini"],
    emphasis: "12 forecasting targets"
  },
  {
    id: "exp-4",
    anchorId: "experience-vip",
    group: "Student Teams & Research",
    projectId: "geospatial-ai",
    stripName: "Vision & Image Processing Lab",
    title: "Geospatial AI Research Assistant",
    company: "Vision and Image Processing Lab",
    dates: "January 2026 - September 2026",
    location: "Waterloo, ON",
    detailLabel: "Data pipeline and sampling",
    defaultBullets: [
      "Developed a reusable Google Earth Engine pipeline to evaluate satellite embeddings across three geographically distinct regions.",
      "Paired 64-dimensional AlphaEarth embeddings with ESA WorldCover labels at approximately 13,000 locations per region, enabling reproducible land-cover classification experiments."
    ],
    notes: [
      {
        topic: "Geospatial data engineering",
        text: "Parameterized geographic boundaries and sampling configurations to run consistent experiments across Waterloo, Dubai and Chernobyl/Pripyat."
      },
      {
        topic: "Experimental evaluation",
        text: "Generated confusion matrices and evaluated classification performance using accuracy, F1-score and Intersection over Union."
      },
      {
        topic: "Error analysis",
        text: "Preserved sample-level predictions and cluster mappings to trace classification errors back to individual geographic locations."
      }
    ],
    techStack: ["Python", "Google Earth Engine", "AlphaEarth", "ESA WorldCover", "scikit-learn", "Pandas"],
    media: {
      src: "/vip.jpg",
      previewSrc: "/vip-preview.webp",
      alt: "Satellite embedding imagery across varied landscapes",
      caption: "Satellite embedding reference imagery across varied landscapes",
      width: 1440,
      height: 810
    },
    secondaryMedia: [
      {
        src: "/vip2.webp",
        alt: "Diagram showing a global embedding field, embedding axes, and a 64-dimensional embedding vector",
        caption: "AlphaEarth embedding representation — reference diagram",
        width: 1364,
        height: 599
      }
    ],
    emphasis: "reusable Google Earth Engine pipeline"
  }
];
