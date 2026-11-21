import type { PanelId } from "../types/navigation";

interface NavigationItem {
  label: string;
  value: PanelId;
}

const uiText = {
  navigation: [
    { label: "Home", value: "home" },
    { label: "About", value: "about" },
    { label: "Skills", value: "skills" },
    { label: "Projects", value: "projects" },
    { label: "Certs", value: "certifications" },
    { label: "Contact", value: "contact" },
  ] satisfies NavigationItem[],
  hero: {
    eyebrow: " ",
    start: "Start",
    next: "Next",
    downloadResume: "Download Resume",
  },
  social: {
    linkedin: "LinkedIn",
    github: "GitHub",
  },
  about: {
    experienceHeading: "Technical Experience",
    educationHeading: "Education",
    achievementsHeading: "Achievements",
    certificationsHeading: "Licenses & Certifications",
  },
  skills: {
    heading: "Technical Skills",
    introduction:
      "A practical technical stack for building data science applications, machine learning projects, and GenAI workflows.",
  },
  projects: {
    heading: "Projects",
    introduction:
      "Selected projects covering GenAI, full stack development, and SaaS platform engineering.",
    viewOnGitHub: "View on GitHub",
  },
  contact: {
    heading: "Contact",
    emailLabel: "Email",
    quickMessageHeading: "Quick Message",
    nameLabel: "Your name",
    emailFieldLabel: "Your email",
    messageLabel: "Message",
    sendMessage: "Send Message",
    sending: "Sending...",
    sentSuccessfully: "Message sent successfully.",
    sendFailed: "Message could not be sent. Please try again or use the email link above.",
    helperText: "This form sends your message directly to my email.",
  },
  footer: {
    rightsReserved: "All rights reserved.",
  },
};

export default uiText;
