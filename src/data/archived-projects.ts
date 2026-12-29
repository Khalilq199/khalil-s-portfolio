// Historical projects retained outside the featured homepage selection.
export interface ArchivedProject {
  id: string;
  title: string;
  tagline: string;
  image: string;
  secondaryImages?: string[];
  problem: string;
  solution: string;
  outcome: string;
  techStack: string[];
  githubUrl?: string;
  demoUrl?: string;
  substackUrl?: string;
  substackLabel?: string;
}

export const archivedProjects: ArchivedProject[] = [
    {
      id: "proj-3",
      title: "NoteAnchor - Secure Notetaking app",
      tagline: "Secure full-stack note-taking with user authentication",
      image: "/noteanchor_1.png",
      secondaryImages: ["/noteanchor_2.png"],
      problem: "I wanted to build a secure, full-stack web app that handles user data correctly end to end.",
      solution: "Built NoteAnchor, a secure note-taking web app using Python, Flask, SQLite, and SQLAlchemy. Implemented user registration, login, and session management with password hashing using Flask-Login. Designed full CRUD functionality for personal notes with per-user data isolation. Used SQLAlchemy ORM for structured database models and clean database access. Added form validation, flash messaging, and Jinja2 templating for dynamic, user-aware pages.",
      outcome: "Delivered a fully functional authentication-based web application with persistent user data. Demonstrated strong fundamentals in backend security, database design, and Flask routing. Built a clean foundation for future extensions such as note encryption, tagging, or cloud deployment.",
      techStack: ["Python", "Flask", "SQLite", "SQLAlchemy", "Flask-Login", "Jinja2", "HTML/CSS", "Git/GitHub"],
      githubUrl: "https://github.com/Khalilq199/NoteAnchor",
      demoUrl: "https://www.youtube.com/watch?v=ggebMio51bU&ab_channel=InnovationByKhalil",
    },
    {
      id: "proj-4",
      title: "Hercules - Automated Pick and Place Robot",
      tagline: "Autonomous robot with multi-sensor perception and control",
      image: "/Hercules_1.jpg",
      problem: "Needed a reliable autonomous system for real-time navigation, object classification, and manipulation.",
      solution: "Built Hercules, an autonomous robot programmed in C/C++ that uses multi-sensor fusion for real-time perception and control. Implemented autonomous navigation, object detection, and a coordinated robotic arm for pick-and-place tasks.",
      outcome: "Delivered a fully autonomous system capable of navigating, classifying objects, and manipulating them without human input. Demonstrated strong fundamentals in embedded C/C++, sensor integration, and real-time robotic control.",
      techStack: ["C", "C++", "Embedded Systems", "Sensor Fusion", "Robotics"],
      githubUrl: "https://github.com/Khalilq199/Automated-Pick-and-Place-robot---Hercules",
    },
];
