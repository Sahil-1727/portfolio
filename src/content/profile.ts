import type { PortfolioProfile } from "./types";

const profile: PortfolioProfile = {
  name: "Sahil Teltumde",
  siteTitle: "Sahil Teltumde Portfolio",
  initials: "ST",
  hero: {
    greeting: "Hi, I'm Sahil Teltumde.",
    headline:
      "",
    summary:
      "Data Science and Generative AI-focused MCA student with hands-on experience building Python applications, LLM-powered systems, and data-driven solutions. Developed projects involving RAG-based retrieval, AI-powered interviews, and customer intelligence analytics. Skilled in Python, SQL, Pandas, Scikit-learn, Flask, and LLM integration, with a focus on solving real-world problems through Machine Learning and Generative AI. Seeking internship opportunities in Data Science, ML, and GenAI.",
  },
  resumeFile: "Sahil_Teltumde_Resume.pdf",
  socialLinks: {
    linkedin: "https://www.linkedin.com/in/sahil-teltumde",
    github: "https://github.com/Sahil-1727",
    takeuforward: "https://takeuforward.org/profile/sahilteltumde",
    leetcode: "https://leetcode.com/u/Sahil_2777/",
  },
  about: {
    location: "Nagpur, Maharashtra, India",
    role: "MCA Student",
    gpa: "Current CGPA, 9.7 / 10.0",
    graduation: "Expected Graduation, 2027",
    experience: [
      {
        title: "AI Engineer Intern — Havet AI",
        period: "November 2026–Present",
        location: "On-site",
        highlights: [
          "Develop MVPs for multiple conversational AI agents, including an interview agent, turning early concepts into functional prototypes.",
          "Build and test WhatsApp automation for integration with the company website using the WhatsApp Business Platform.",
          "Explore Meta for Developers and Meta Business Suite to configure business messaging and validate automation workflows ahead of deployment.",
        ],
      },
      {
        title: "Freelance Backend Developer, Remote Client Project: PG Finder",
        period: "June 2026",
        location: "Remote",
        highlights: [
          "Designed and delivered a full-stack Paying Guest discovery platform for a local client using Python and Flask.",
          "Architected a PostgreSQL database to securely manage property listings, tenant details, and availability status.",
        ],
      },
    ],
    education: [
      {
        degree: "Master of Computer Applications (MCA)",
        period: "Expected 2027",
        institution:
          "GH Raisoni College of Engineering and Management, Nagpur, Maharashtra",
        detail: "Current CGPA: 9.7 / 10.0",
      },
      {
        degree: "Bachelor of Computer Application (BCA)",
        period: "Graduated 2025",
        institution: "Santaji Mahavidyalaya, Nagpur, Maharashtra",
        detail: "Percentage: 82.25%",
      },
    ],
    achievements: [
      "🏆 Won 1st Place at Code Battle 1.0 (March 2026) — built a Flask backend for a placement tracker under competition conditions.",
    ],
    certifications: [
      {
        title: "AI Fundamentals: Foundations for Understanding AI",
        issuer: "IBM",
        issued: "2025",
        credentialUrl: "https://www.credly.com/badges/762fc103-4065-438e-bf62-df17ed13fd4d",
      },
      {
        title: "AI Agents Fundamentals",
        issuer: "Hugging Face",
        issued: "Oct 2026",
        credentialUrl: "https://huggingface.co/datasets/agents-course/certificates/resolve/main/certificates/sahil1727/2026-10-17.png",
        pdfFile: "huggingfaceAiagents.png",
      },
      {
        title: "Python",
        issuer: "Kaggle",
        issued: "Oct 2026",
        credentialUrl: "https://www.kaggle.com/learn/certification/sahilteltumde/python",
        pdfFile: "Sahil teltumde - Python.png",
      },
      {
        title: "Intro to SQL",
        issuer: "Kaggle",
        issued: "Oct 2026",
        credentialUrl: "https://www.kaggle.com/learn/certification/sahilteltumde/intro-to-sql",
        pdfFile: "Sahil teltumde - Intro to SQL.png",
      },
      {
        title: "Machine Learning",
        issuer: "Kaggle",
        issued: "Oct 2026",
        credentialUrl: "https://www.kaggle.com/learn/certification/sahilteltumde/intro-to-machine-learning",
        pdfFile: "Sahil teltumde - Intro to Machine Learning.png",
      },
      {
        title: "Data Science",
        issuer: "Code with Harry",
        issued: "Mar 2026",
        pdfFile: "The_Ultimate_Job_Ready_Data_Science_Course_Certificate (1).pdf",
      },
      {
        title: "Pandas For Data Analysis",
        issuer: "Kaggle",
        issued: "Oct 2026",
        credentialUrl: "https://www.kaggle.com/learn/certification/sahilteltumde/pandas",
        pdfFile: "Sahil teltumde - Pandas.png",
      },
      {
        title: "Tata - GenAI Powered Data Analytics Job Simulation",
        issuer: "Forage",
        issued: "Oct 2026",
        credentialUrl: "https://www.theforage.com/completion-certificates/ifobHAoMjQs9s6bKS/gMTdCXwDdLYoXZ3wG_ifobHAoMjQs9s6bKS_6ad0595d370ca66eb2fce89c_1792044227907_completion_certificate.pdf",
        pdfFile: "Forage-dataAnalytics.pdf",
      },
    ],
  },
  skillGroups: [
    {
      id: "languages",
      title: "Languages",
      skills: ["Python", "Java", "SQL"],
    },
    {
      id: "datascience",
      title: "Data Science & ML",
      skills: [
        "Pandas",
        "NumPy",
        "scikit-learn",
        "Matplotlib",
        "Seaborn",
        "TensorFlow",
        "Machine Learning",
        "Deep Learning",
        "Neural Networks",
        "Beautiful Soup",
      ],
    },
    {
      id: "frameworks",
      title: "Frameworks",
      skills: ["Flask"],
    },
    {
      id: "databases",
      title: "Databases & APIs",
      skills: [
        "PostgreSQL (Neon)",
        "MySQL",
        "ChromaDB",
        "REST APIs",
        "Brevo API",
        "OpenRouteService API",
        "Postman",
      ],
    },
    {
      id: "tools",
      title: "Tools & Platforms",
      skills: [
        "Jupyter Lab",
        "PyCharm",
        "MySQL Workbench",
        "Google Colab",
        "Git/GitHub",
        "Render",
        "Arduino IDE",
      ],
    },
    {
      id: "concepts",
      title: "Core Concepts",
      skills: ["Statistics", "Probability", "Data Analysis", "Feature Engineering", "Model Evaluation", "DSA", "OOP", "DBMS", "DevOps and CI/CD fundamentals"],
    },
    {
      id: "iot",
      title: "IoT & Integrations",
      skills: ["NodeMCU/ESP8266", "C++", "REST API integration", "HTTP", "API testing (Postman)", "Technical Documentation"],
    },
  ],
  projects: [
    {
      id: "ragAssistant",
      title: "Coursewise — RAG Assistant for Educational Videos",
      type: "GenAI / RAG",
      description:
        "A retrieval-augmented assistant that answers questions about educational videos with cited transcript passages and timestamped YouTube links.",
      highlights: [
        "Built a local pipeline with FFmpeg and Whisper to extract lecture audio, transcribe Hindi speech, and preserve video titles and timestamps.",
        "Prototyped retrieval with Ollama, BGE-M3 embeddings, and Llama 3.2, then expanded it into a responsive React and FastAPI app using ChromaDB for cited answers.",
        "For the deployed version, grouped transcripts into 45-second passages, generated Gemini embeddings, and used Gemini to answer questions.",
        "Deployed on Render with an encrypted course index and links to the original YouTube lessons at relevant timestamps.",
      ],
      tech: ["Python", "React", "FastAPI", "Whisper", "FFmpeg", "Ollama", "BGE-M3", "Llama 3.2", "ChromaDB", "Gemini API", "Docker", "Render"],
      link: "https://github.com/Sahil-1727/Rag-Based-AI-Teaching-Assistant",
      liveLink: "https://coursewise-ro10.onrender.com/",
    },
    {
      id: "aiInterviewer",
      title: "AI Interviewer",
      type: "GenAI / Flask",
      description:
        "An AI interview practice app that tailors questions and feedback to a job description and résumé.",
      highlights: [
        "Uses Google Gemini to create technical, project, problem-solving, and behavioral questions, score answers, and produce a final interview scorecard.",
        "Supports typed or recorded answers, local transcription with faster-whisper, question audio with edge-tts, and an optional camera preview.",
        "Stores session data server-side with Flask-Session to support longer interview histories.",
      ],
      tech: ["Python", "Flask", "Google Gemini API", "faster-whisper", "edge-tts", "pypdf", "Flask-Session"],
      link: "https://github.com/Sahil-1727/AI-Interviewer",
      liveLink: "https://ai-interviewer-795b.onrender.com/",
    },
    {
      id: "devtrack",
      title: "DevTrack — AI-Powered Internship Tracker",
      type: "Full Stack",
      description:
        "An internship tracker with a profile-aware AI career assistant for personalized interview and internship guidance.",
      highlights: [
        "Uses Groq to provide guidance from a user’s profile and applications, with consent and topic guardrails.",
        "Built a responsive React and TypeScript frontend with a Flask backend for application tracking, search, status filters, and pagination.",
        "Deployed on Render with Neon PostgreSQL and SQLAlchemy.",
      ],
      tech: ["Groq API", "React", "TypeScript", "Flask", "PostgreSQL", "SQLAlchemy"],
      link: "https://github.com/Sahil-1727/devtrack",
      liveLink: "https://devtrack-fjw4.onrender.com/",
    },
    {
      id: "bizIntelEngine",
      title: "Business Decision Intelligence Engine",
      type: "Data Science / Machine Learning",
      description:
        "An end-to-end business intelligence dashboard built with the Olist e-commerce dataset, turning data into actionable business recommendations.",
      highlights: [
        "Analyzes 96K+ delivered orders across customer, product, revenue, seller, delivery, and review intelligence.",
        "Implements RFM and K-Means customer segmentation, with predictive ML experiments for repeat purchases, delivery delays, and customer dissatisfaction.",
        "Provides evidence-based business recommendations through PostgreSQL-backed REST APIs and interactive visualizations.",
      ],
      tech: ["Python", "Pandas", "NumPy", "SQL", "PostgreSQL", "Scikit-learn", "Matplotlib", "Seaborn", "Flask", "Plotly", "Bootstrap"],
      link: "https://github.com/Sahil-1727/Business-Decision-Intelligence",
      liveLink: "https://ecommerce-intelligence-hazel.vercel.app/",
    },
    {
      id: "queueSystem",
      title: "Digital Queue Management System",
      type: "SaaS Platform",
      description:
        "A multi-tenant queue management platform for clinics with live tracking and automated notifications.",
      highlights: [
        "Built the platform to support multiple clinics and their queues.",
        "Integrated OpenRouteService for live tracking and Brevo to email queue position updates.",
      ],
      tech: ["Python", "Flask", "SQL", "OpenRouteService API", "Brevo API"],
      link: "https://github.com/Sahil-1727/digital-queue-management-system",
      liveLink: "https://digital-queue-management-system-1.onrender.com",
    },
    {
      id: "housePricePredictor",
      title: "Bangalore House Price Predictor",
      type: "Machine Learning",
      description:
        "A house price prediction service built with a trained machine learning pipeline and Flask API.",
      highlights: [
        "Built a Random Forest pipeline with median imputation, standard scaling, and one-hot encoding using scikit-learn’s ColumnTransformer.",
        "Evaluated the model with 10-fold cross-validation.",
        "Deployed a Flask REST API with a /predict endpoint for real-time predictions from JSON input.",
      ],
      tech: ["Python", "scikit-learn", "Flask", "REST API", "joblib"],
      link: "https://github.com/Sahil-1727/bangalore-house-price-predictor",
    },
    {
      id: "smartHome",
      title: "Smart Home IoT System",
      type: "IoT / Embedded Systems",
      description:
        "A three-layer smart home system for controlling room lights through a web dashboard and voice commands.",
      highlights: [
        "Connected a Flask backend to four ESP8266-controlled lights through HTTP endpoints.",
        "Logged device actions and events in MySQL and handled active-low pins and transistor-driven LED circuits.",
        "Debugged firmware, backend, and network issues, including threading, CPU load, and race conditions; documented the system architecture and data flow.",
      ],
      tech: ["ESP8266", "C++", "Python", "Flask", "MySQL", "REST API"],
      link: "https://github.com/Sahil-1727/smart-home-nodemcu",
      liveLink: "https://drive.google.com/drive/folders/1sxf_2_LJ4erH08dEwIo-839QQIJ9MK70",
    },
  ],
  contact: {
    introduction:
      "I am open to Data Science, Machine Learning, and GenAI internship opportunities.",
    email: "sahilteltumde27@gmail.com",
    formSubject: "New message from Sahil Teltumde Portfolio",
  },
};

export default profile;
