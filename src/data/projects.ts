export interface ProjectMedia {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface ProjectDetailGroup {
  title: string;
  text: string;
  figure?: ProjectMedia;
  showPipelineOnMobile?: boolean;
}

export interface ProjectLink {
  label: string;
  href: string;
  demo?: boolean;
}

export interface FeaturedProject {
  id: string;
  title: string;
  shortTitle?: string;
  detailLabel: string;
  summaryBullets: string[];
  detailGroups: ProjectDetailGroup[];
  technologies: string[];
  primaryMedia: ProjectMedia;
  companionMedia?: ProjectMedia;
  galleryOnly?: ProjectMedia[];
  links: ProjectLink[];
  relatedExperience?: { anchor: string; label: string };
  layout: "scenario" | "rag" | "research" | "voice";
  results?: { region: string; accuracy: string }[];
}

export const projects: FeaturedProject[] = [
  {
    id: "insightpulse",
    title: "InsightPulse",
    layout: "scenario",
    galleryOnly: [{
      src: "/scenario-playground4.png",
      alt: "Walk-forward validation errors by volatility and forecast target, with the final test period still sealed",
      caption: "Three of 12 targets beat the best simple benchmark on mean absolute error across five validation periods.",
      width: 1920,
      height: 1140
    }],
    detailLabel: "Forecasting method",
    summaryBullets: [
      "Adjust eight economic inputs and compare 21-trading-day forecasts against a validated market snapshot.",
      "The Scenario Playground shows how each forecast changes from baseline, which inputs contributed and how much confidence to place in the result."
    ],
    detailGroups: [
      {
        title: "Feature engineering",
        text: "Constructed an event-aware modeling dataset from 615 economic release events, resulting in 584 observations and 58 features aligned with historically available information."
      },
      {
        title: "Model development",
        text: "The runtime uses independent Ridge regression pipelines for 12 financial targets. We evaluated XGBoost as an experimental alternative."
      },
      {
        title: "Temporal validation",
        text: "Evaluated models across five expanding walk-forward folds, using target-aware purging and fold-specific preprocessing to prevent information leakage."
      },
      {
        title: "Model selection",
        text: "Compared predictive error, directional accuracy and scenario responsiveness against simple benchmarks, retaining confidence warnings where predictive evidence was weak."
      },
      {
        title: "Explainability",
        text: "Ridge contributions add up to the change from baseline. Historical-range checks and sensitivity diagnostics help interpret these predictive associations without assuming causation.",
        figure: {
          src: "/scenario-playground3.png",
          alt: "Ridge attributes a 0.0592% incremental S&P 500 projection to the oil input. The interface labels research confidence low.",
          caption: "The oil price input accounts for the full S&P 500 change in this single-shock example.",
          width: 830,
          height: 646
        }
      }
    ],
    technologies: ["Python", "scikit-learn", "XGBoost", "Pandas", "NumPy", "FRED", "ALFRED", "yfinance"],
    primaryMedia: {
      src: "/scenario-playground2.png",
      alt: "Oil shock scenario with a December 24 baseline, projected changes across six assets and low to very low research confidence",
      caption: "A hypothetical 10% oil price increase shifts the S&P 500 forecast by +0.06% in this low-confidence example.",
      width: 1920,
      height: 1140
    },
    links: [
      {
        label: "Try live demo",
        href: "https://insightpulse-8m60.onrender.com/scenario",
        demo: true
      },
      {
        label: "Team repository",
        href: "https://github.com/SharanyaBasu/InsightPulse"
      }
    ],
    relatedExperience: {
      anchor: "experience-watai",
      label: "My role at WAT.ai"
    }
  },
  {
    id: "geospatial-ai",
    title: "Geospatial AI",
    layout: "research",
    detailLabel: "Classification and error analysis",
    summaryBullets: [
      "Investigated whether pretrained satellite embeddings could distinguish urban and non-urban land across different geographic environments using unsupervised K-Means clustering.",
      "In Chernobyl/Pripyat, 96.8% overall accuracy still meant missing 24 of 143 urban samples, demonstrating the effect of class imbalance."
    ],
    detailGroups: [
      {
        title: "Experimental methodology",
        text: "Used approximately 10,000 training samples and 3,000 held-out samples per region, mapping cluster assignments to land-cover classes using training labels."
      },
      {
        title: "Class imbalance",
        text: "The model detected 119 of 143 urban samples in Chernobyl/Pripyat. Overall accuracy was influenced by the large proportion of non-urban samples."
      },
      {
        title: "Regional performance",
        text: "In Dubai, the model produced 173 false positives and 82 false negatives, highlighting differences in classification performance across geographic environments.",
        figure: {
          src: "/dubai__2020__urban_vs_nonurban__kmeans__K10__20260424_132821__confusion_matrix.png",
          alt: "Dubai confusion matrix with 173 non-urban samples classified as urban and 82 urban samples missed.",
          caption: "Dubai. False urban predictions outnumbered missed urban samples.",
          width: 1446,
          height: 1159
        }
      }
    ],
    technologies: ["AlphaEarth", "ESA WorldCover", "K-Means", "scikit-learn", "NumPy", "Matplotlib"],
    results: [
      {
        region: "Waterloo",
        accuracy: "86.2%"
      },
      {
        region: "Dubai",
        accuracy: "91.5%"
      },
      {
        region: "Chernobyl/Pripyat",
        accuracy: "96.8%"
      }
    ],
    primaryMedia: {
      src: "/chernobyl_pripyat__2020__urban_vs_nonurban__kmeans__K10__20260424_132823__confusion_matrix.png",
      alt: "Chernobyl/Pripyat confusion matrix. K-Means classified 119 urban samples correctly and missed 24.",
      caption: "Chernobyl/Pripyat. The urban row shows 119 correct predictions and 24 misses.",
      width: 1446,
      height: 1159
    },
    links: [
      {
        label: "Research notebook",
        href: "https://colab.research.google.com/drive/1XAcZv0jdGLmRCgMEziG8X2KLXmyrqGvY?usp=sharing"
      }
    ],
    relatedExperience: {
      anchor: "experience-vip",
      label: "My role at the lab"
    }
  },
  {
    id: "pulseai",
    title: "PulseAI — Medical RAG Assistant",
    shortTitle: "PulseAI",
    layout: "rag",
    detailLabel: "Retrieval and deployment",
    summaryBullets: [
      "Built a retrieval-augmented generation assistant that retrieves relevant passages from medical literature to ground LLM-generated responses.",
      "Deployed a containerized Flask application on AWS EC2, automating Docker image builds and deployment through GitHub Actions and Amazon ECR."
    ],
    detailGroups: [
      {
        title: "Document ingestion",
        text: "Developed a PDF processing pipeline that splits medical literature into chunks of up to 500 characters with a 20-character target overlap."
      },
      {
        title: "Vector embeddings",
        showPipelineOnMobile: true,
        text: "Generated 384-dimensional MiniLM embeddings and indexed them in Pinecone for semantic similarity search."
      },
      {
        title: "Retrieval and generation",
        text: "Orchestrated retrieval through LangChain, supplying the three closest passages to GPT-4.1 as context for each response."
      },
      {
        title: "CI/CD infrastructure",
        text: "Automated container builds, registry publishing and deployment through GitHub Actions, Amazon ECR and an EC2-hosted runner.",
        figure: {
          src: "/pulseai1.jpg",
          alt: "Deployment diagram connecting GitHub Actions, Docker, AWS ECR, EC2, port mapping, and users",
          caption: "GitHub Actions builds the Docker image, publishes it to ECR and deploys to EC2.",
          width: 1475,
          height: 347
        }
      }
    ],
    technologies: ["Python", "Flask", "LangChain", "Pinecone", "MiniLM", "Docker", "AWS", "GitHub Actions"],
    primaryMedia: {
      src: "/pulseai ss.png",
      alt: "PulseAI medical chatbot interface showing user questions, assistant replies, and the message input",
      caption: "PulseAI chat interface. A sample exchange from the application.",
      width: 921,
      height: 626
    },
    companionMedia: {
      src: "/pulseai2.jpg",
      alt: "Diagram showing medical PDFs, document extraction, chunking, an embedding model, vectors, and Pinecone",
      caption: "PDF ingestion. Extracted passages are split, embedded and indexed in Pinecone.",
      width: 1154,
      height: 644
    },
    links: [
      {
        label: "Code",
        href: "https://github.com/Khalilq199/PulseAI"
      },
      {
        label: "Technical writeup",
        href: "https://khalilahmadqamar.substack.com/p/pulseai-medical-rag-chatbot"
      }
    ]
  },
  {
    id: "ai-voice-assistant",
    title: "AI Voice Assistant",
    layout: "voice",
    detailLabel: "Voice sessions and storage",
    summaryBullets: [
      "Built a real-time AI voice receptionist using OpenAI Realtime and LiveKit, enabling two-way conversations with automotive service customers.",
      "Integrated LLM function calling with SQLite to create and retrieve vehicle profiles through conversational requests."
    ],
    detailGroups: [
      {
        title: "Real-time communication",
        text: "Implemented bidirectional audio streaming through WebRTC and LiveKit, connecting a React frontend to a multimodal AI agent."
      },
      {
        title: "Session management",
        text: "Developed a Flask backend that issues room-specific access tokens, allowing callers to establish independent voice sessions."
      },
      {
        title: "Agentic tool calling",
        text: "Connected the AI agent to database operations through callable Python functions, enabling VIN-based vehicle lookups and persistent profile creation.",
        figure: {
          src: "/ai_voice_assistant_2.png",
          alt: "Voice receptionist session with microphone controls and agent messages requesting a vehicle VIN",
          caption: "The agent requests a VIN to look up a vehicle profile.",
          width: 1902,
          height: 990
        }
      }
    ],
    technologies: ["Python", "Flask", "React", "LiveKit", "WebRTC", "OpenAI Realtime", "SQLite"],
    primaryMedia: {
      src: "/AI assistant in voice.png",
      alt: "Live voice-agent interface with a transcript creating a Toyota Land Cruiser vehicle profile",
      caption: "The caller describes a Toyota Land Cruiser and the agent confirms the new vehicle profile.",
      width: 1307,
      height: 675
    },
    links: [
      {
        label: "Code",
        href: "https://github.com/Khalilq199/AI-Voice-Assisstant"
      },
      {
        label: "Video demo",
        href: "https://www.youtube.com/watch?v=cD3q9o8iKaE&ab_channel=InnovationByKhalil"
      }
    ]
  }
];
