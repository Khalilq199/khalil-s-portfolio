export const profile = {
  name: "Khalil Ahmad Qamar",
  university: "University of Waterloo",
  degree: "Mechatronics Engineering",
  location: "Waterloo, ON",
  summary: "I build software and AI systems, from machine learning infrastructure and data pipelines to intelligent applications.",
  email: "kaqamar@uwaterloo.ca",
  linkedin: "https://www.linkedin.com/in/kaq05/",
  github: "https://github.com/Khalilq199",
  phone: "+1 (647) 913-6891",
};

export const navigation = [
  { label: "Experience", href: "#experience" },
  { label: "Selected Work", href: "#projects" },
  { label: "Contact", href: "#contact" },
  { label: "Resume", href: "#resume" },
];

export const contactLinks = [
  { label: "LinkedIn", href: profile.linkedin, external: true },
  { label: "GitHub", href: profile.github, external: true },
  { label: "Phone", href: `tel:${profile.phone.replace(/[^+\d]/g, "")}`, external: false },
];
