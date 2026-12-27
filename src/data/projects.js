export const projects = [
  {
    id: "jusbook-platform",
    index: "01",
    title: "Jusbook – Business Management AI Scheduling Platform",
    period: "Feb 2025 – Sep 2026",
    category: "Full-Stack & AI",
    badge: "Production Platform",
    image: "/images/project-jusbook.png",
    imageFit: "contain",
    imageBg: "#0f1221",
    imageAlt: "JusBook Scheduler workspace showing Google and Microsoft OAuth login alongside the Meet Tara AI scheduling assistant",
    subtitle:
      "Centralized booking, workflow automation, calendar sync, payments, and Tara AI agentic assistant",
    description:
      "Contributed to the Jusbook web platform enabling service providers to manage services, customers, appointments, calendars, payments, and business operations through a centralized dashboard powered by Tara AI.",
    tags: [
      "React",
      "TypeScript",
      "Vite",
      "Redux",
      "TanStack Query",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Redis",
      "Tara AI"
    ],
    github: "https://github.com/AnilKumar658",
    featured: true,
    stats: {
      period: "Feb 2025 – Sep 2026",
      stack: "React + Node + Postgres",
      ai: "Tara AI Agentic System"
    },
    keyFeatures: [
      "Built frontend features with React and TypeScript and backend APIs using Node.js and Express.js for booking workflows, business management, and integrations.",
      "Contributed to Tara AI, a custom agentic system for multi-source scheduling, decision-making, and business assistance.",
      "Integrated Jusbook's custom calendar, Google Calendar, Microsoft Outlook Calendar, and holiday calendars to consolidate scheduled events and available slots.",
      "Enabled AI-assisted daily planning, availability analysis, revenue/business summaries, platform navigation, and booking actions.",
      "Implemented custom email OTP verification via Amazon SES, Google and Microsoft OAuth 2.0 authentication, and Razorpay and Stripe payment integrations.",
      "Worked with PostgreSQL and Redis for persistence, caching, and session handling; contributed to Zoho CRM data migration and analytics pipelines."
    ]
  },
  {
    id: "brain-tumor-detection",
    index: "02",
    title: "Brain Tumor Detection from MRI Scans",
    period: "Jul 2024 – Aug 2024",
    category: "AI & Machine Learning",
    badge: "Computer Vision",
    image: "/images/project-brain-mri.png",
    imageAlt: "Brain Tumor Detection System interface showing input MRI scan, Grad-CAM attention map, and class probabilities",
    subtitle: "CNN-based medical image classification with a Flask web interface",
    description:
      "Developed a Convolutional Neural Network image classification model in PyTorch to identify brain tumor patterns from MRI scans, paired with a Flask web interface for uploading images and viewing predictions.",
    tags: ["Python", "PyTorch", "OpenCV", "Flask", "MySQL"],
    github: "https://github.com/AnilKumar658/Brain_Tumor_Detection_System",
    featured: false,
    stats: {
      period: "Jul 2024 – Aug 2024",
      framework: "PyTorch + OpenCV",
      interface: "Flask + MySQL"
    },
    keyFeatures: [
      "Developed a CNN-based image classification model in PyTorch to identify brain tumor patterns in MRI scans.",
      "Applied OpenCV preprocessing to prepare uploaded MRI images for inference.",
      "Built a Flask-based web interface to upload MRI scans and display model predictions with MySQL storage."
    ]
  },
  {
    id: "fake-news-classification",
    index: "03",
    title: "Fake News Classification",
    period: "Dec 2022 – Jan 2023",
    category: "AI & Machine Learning",
    badge: "NLP",
    image: "/images/project-fake-news.png",
    imageAlt: "Fake News Prediction System showing article text input, Logistic Regression TF-IDF classification result, confidence bar, and probability breakdown",
    subtitle: "TF-IDF text classification benchmarking Logistic Regression, Naive Bayes, and SVM",
    description:
      "Developed a supervised NLP text classification pipeline using TF-IDF feature extraction to distinguish real and fake news, evaluating Logistic Regression, Naive Bayes, and SVM classifiers.",
    tags: ["Python", "Scikit-learn", "NumPy", "NLP", "TF-IDF"],
    github: "https://github.com/AnilKumar658/fake_news_prediction",
    featured: false,
    stats: {
      period: "Dec 2022 – Jan 2023",
      features: "TF-IDF Vectorization",
      models: "LogReg / NB / SVM"
    },
    keyFeatures: [
      "Built a text preprocessing and TF-IDF vectorization pipeline to distinguish real and fake news articles.",
      "Compared Logistic Regression, Naive Bayes, and Support Vector Machine models to evaluate classification performance."
    ]
  }
];
