import { experiences } from "@/data/experience";

export interface ProjectMedia {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface ProjectDetailGroup {
  title: string;
  bullets: string[];
}

export interface ProjectLink {
  label: string;
  href: string;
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
  secondaryMedia: ProjectMedia[];
  links: ProjectLink[];
  relatedExperienceAnchor?: string;
  layout: "scenario" | "rag" | "research" | "voice";
  results?: { region: string; accuracy: string }[];
}

function experienceSource(anchorId: string) {
  const experience = experiences.find((entry) => entry.anchorId === anchorId);
  if (!experience) throw new Error(`Missing project experience source: ${anchorId}`);
  return experience;
}

const watai = experienceSource("experience-watai");
const vip = experienceSource("experience-vip");

// Shared research facts and evaluation results come from the approved Experience data.
const regionalResults = vip.detailBullets.flatMap((bullet) => {
  const match = bullet.match(/^(.+): (\d+\.\d+%) accuracy$/);
  return match ? [{ region: match[1], accuracy: match[2] }] : [];
});

export const projects: FeaturedProject[] = [
  {
    id: "insightpulse",
    title: "InsightPulse",
    layout: "scenario",
    detailLabel: "Forecasting method",
    summaryBullets: [
      "At WAT.ai, I built a scenario engine for comparing eight macroeconomic shocks across 12 market and sector targets over 21 trading days.",
      "I trained and evaluated Ridge baselines on time-aligned market data, using point-in-time features to prevent look-ahead leakage.",
    ],
    detailGroups: [
      { title: "Building a scenario", bullets: [
        "Eight shock values, five release flags and 45 market-state inputs make up the 58-feature matrix. Sampling follows macroeconomic release dates.",
        "The engine compares a baseline with a hypothetical shock over 21 trading days. The 12 targets include market and sector returns and the change in the 10-year Treasury yield.",
      ] },
      { title: "Evaluating the baseline", bullets: [
        "Each row contains only information available on its prediction date. Purged walk-forward splits keep evaluation dates ahead of training dates.",
        "I evaluated the Ridge models using directional accuracy, mean absolute error and R².",
      ] },
    ],
    technologies: watai.techStack,
    primaryMedia: {
      src: "/InsightPulse scenario playground.png",
      alt: "InsightPulse macro interface with eight scenario inputs, yield curve, macro indicators, and correlation monitor",
      caption: "Scenario Playground. Eight shock inputs sit alongside the yield curve and market context.",
      width: 1917, height: 982,
    },
    secondaryMedia: [{
      src: "/insightpulse front page.png",
      alt: "InsightPulse overview showing sentiment, a market narrative, and cross-asset market prices",
      caption: "Market overview — sentiment, narrative, and cross-asset context.",
      width: 1917, height: 982,
    }],
    links: [{ label: "Team repository", href: "https://github.com/SharanyaBasu/InsightPulse" }],
    relatedExperienceAnchor: watai.anchorId,
  },
  {
    id: "geospatial-ai",
    title: "Geospatial AI",
    layout: "research",
    detailLabel: "Sampling and evaluation",
    summaryBullets: [
      "Can satellite embeddings distinguish urban from non-urban land?",
      "I paired 64-dimensional AlphaEarth embeddings with WorldCover labels and used training labels alone to map KMeans clusters to classes. Each region had about 3,000 held-out samples.",
    ],
    detailGroups: [
      { title: "Sampling each region", bullets: [
        "The same Earth Engine pipeline samples about 10,000 training locations and 3,000 evaluation locations per region. Each location pairs an annual AlphaEarth embedding with a WorldCover label.",
      ] },
      { title: "Interpreting the clusters", bullets: [
        "I used training labels to map KMeans clusters to urban and non-urban classes, then evaluated the mapping on the held-out locations.",
        "The saved predictions, class mappings and confusion matrices let me examine errors in each region alongside accuracy, F1 and IoU.",
      ] },
    ],
    technologies: vip.techStack,
    results: regionalResults,
    primaryMedia: {
      src: "/dubai__2020__urban_vs_nonurban__kmeans__K10__20260424_132821__confusion_matrix.png",
      alt: "Dubai KMeans confusion matrix with non-urban and urban labels, k equals 10",
      caption: "Dubai — urban/non-urban KMeans evaluation, k = 10.",
      width: 1446, height: 1159,
    },
    secondaryMedia: [{
      src: "/vip.jpg",
      alt: "Reference montage of satellite embedding visualizations across varied landscapes",
      caption: "Satellite embedding reference imagery — visual context for the research.",
      width: 1440, height: 810,
    }, {
      src: "/chernobyl_pripyat__2020__urban_vs_nonurban__kmeans__K10__20260424_132823__confusion_matrix.png",
      alt: "Chernobyl and Pripyat KMeans confusion matrix with non-urban and urban labels, k equals 10",
      caption: "Chernobyl/Pripyat — urban/non-urban KMeans evaluation, k = 10.",
      width: 1446, height: 1159,
    }],
    links: [{ label: "Research notebook", href: "https://colab.research.google.com/drive/1XAcZv0jdGLmRCgMEziG8X2KLXmyrqGvY?usp=sharing" }],
    relatedExperienceAnchor: vip.anchorId,
  },
  {
    id: "pulseai",
    title: "PulseAI — Medical RAG Assistant",
    shortTitle: "PulseAI",
    layout: "rag",
    detailLabel: "Retrieval and deployment",
    summaryBullets: [
      "I built a chatbot that searches clinical literature for passages relevant to a reader’s question.",
      "I indexed PDF chunks in Pinecone, connected retrieval to the Flask app with LangChain, and automated deployment to AWS.",
    ],
    detailGroups: [
      { title: "Problem", bullets: [
        "LLMs are unsafe for medical use when relying on internal knowledge due to hallucinations and lack of grounding.",
        "Keyword-based search fails to capture semantic meaning in complex medical queries.",
      ] },
      { title: "What I built", bullets: [
        "Built an end-to-end Retrieval-Augmented Generation (RAG) medical chatbot grounded in textbooks and clinical literature.",
        "Implemented a PDF ingestion and chunking pipeline, generated embeddings, and indexed them in Pinecone for semantic retrieval.",
        "Developed a Flask API with LangChain-based orchestration and deployed the system using Docker, AWS EC2, and GitHub Actions CI/CD.",
      ] },
      { title: "Outcome", bullets: [
        "Enabled evidence-grounded medical question answering using semantic retrieval rather than model recall.",
        "Delivered a fully deployed, production-style AI system with automated cloud deployment.",
      ] },
    ],
    technologies: ["Python", "LangChain", "Flask", "Pinecone", "Docker", "AWS (EC2, ECR)", "GitHub Actions", "LLMs", "Embedding Models"],
    primaryMedia: {
      src: "/pulseai ss.png",
      alt: "PulseAI medical chatbot interface showing user questions, assistant replies, and the message input",
      caption: "PulseAI chat interface. A sample exchange from the application.",
      width: 921, height: 626,
    },
    companionMedia: {
      src: "/pulseai2.jpg",
      alt: "Diagram showing medical PDFs, document extraction, chunking, an embedding model, vectors, and Pinecone",
      caption: "PDF ingestion. Extracted passages are split, embedded and indexed in Pinecone.",
      width: 1154, height: 644,
    },
    secondaryMedia: [{
      src: "/pulseai1.jpg",
      alt: "Deployment diagram connecting GitHub Actions, Docker, AWS ECR, EC2, port mapping, and users",
      caption: "Deployment pipeline — GitHub Actions, Docker, and AWS infrastructure.",
      width: 1475, height: 347,
    }],
    links: [
      { label: "Code", href: "https://github.com/Khalilq199/PulseAI" },
      { label: "Technical writeup", href: "https://khalilahmadqamar.substack.com/p/pulseai-medical-rag-chatbot" },
    ],
  },
  {
    id: "ai-voice-assistant",
    title: "AI Voice Assistant",
    layout: "voice",
    detailLabel: "Voice sessions and storage",
    summaryBullets: [
      "I built a voice receptionist that creates and looks up vehicle records during a conversation.",
      "Room-scoped LiveKit tokens isolate audio sessions, and the Flask backend reads and writes vehicle data in SQLite.",
    ],
    detailGroups: [
      { title: "Problem", bullets: [
        "Most voice assistants are single-user and limited to scripted interactions.",
        "Real-time, multi-user voice systems with live AI reasoning are hard to build and scale.",
      ] },
      { title: "What I built", bullets: [
        "Built a real-time AI voice receptionist using Python, Flask, React, SQLite, and LiveKit.",
        "Implemented low-latency two-way voice conversations powered by OpenAI GPT models.",
        "Designed multi-room session management to support concurrent users and agents.",
        "Added secure token-based authentication for LiveKit audio sessions.",
        "Built a modular backend with an extensible agent framework and a SQLite-backed data layer for real queries (e.g., vehicle lookups).",
      ] },
      { title: "Outcome", bullets: [
        "Delivered a fully functional multi-session voice AI system with reliable real-time performance.",
        "Demonstrated an end-to-end architecture combining audio streaming, LLMs, backend services, and persistent data.",
        "Created a scalable foundation for future task-specific agents and external API integrations.",
      ] },
    ],
    technologies: ["Python", "Flask", "React", "SQLite", "LiveKit", "WebRTC", "OpenAI GPT models", "REST APIs", "Git/GitHub"],
    primaryMedia: {
      src: "/AI assistant in voice.png",
      alt: "Live voice-agent interface with a transcript creating a Toyota Land Cruiser vehicle profile",
      caption: "A caller supplies a Toyota Land Cruiser. The transcript shows the agent confirming the new vehicle record.",
      width: 1307, height: 675,
    },
    secondaryMedia: [{
      src: "/ai_voice_assistant_2.png",
      alt: "Voice receptionist session with microphone controls and agent messages requesting a vehicle VIN",
      caption: "Session interface — audio controls and the agent’s vehicle lookup prompt.",
      width: 1902, height: 990,
    }],
    links: [
      { label: "Code", href: "https://github.com/Khalilq199/AI-Voice-Assisstant" },
      { label: "Video demo", href: "https://www.youtube.com/watch?v=cD3q9o8iKaE&ab_channel=InnovationByKhalil" },
    ],
  },
];
