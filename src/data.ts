import { Project, ExperienceItem, SkillCategory, Testimonial, AIFact, GithubStats } from "./types";

export const PORTFOLIO_OWNER = {
  name: "Sunkara Kasturi Akshaya",
  title: "Full Stack Developer | AI & ML Graduate",
  taglines: [
    "Full Stack Developer",
    "AI & ML Graduate",
    "Python Developer",
    "AI Enthusiast"
  ],
  bio: "Passionate Full Stack Developer and AI & ML graduate with experience building intelligent web applications, machine learning solutions, and scalable full-stack applications. I enjoy solving real-world problems using Artificial Intelligence, Python, React, and modern web technologies while continuously learning emerging technologies.",
  email: "sunkaraakshaya11@gmail.com",
  phone: "+91 9110794273",
  location: "Hyderabad, Telangana, India",
  lat: 17.3850,
  lng: 78.4867,
  github: "https://github.com/Akshaya-cpu",
  linkedin: "https://linkedin.com/in/sunkarakasturiakshaya",
  resumeUrl: "#", 
};

export const PROJECTS: Project[] = [
  {
    id: "careerpath-ai",
    title: "CareerPath AI",
    description: "An AI-powered career guidance platform that analyzes resumes, recommends personalized career roadmaps, provides skill gap analysis, and helps users prepare for interviews.",
    longDescription: "CareerPath AI is a full-stack platform designed to eliminate career indecision. By analyzing student or professional profiles, interests, and existing technical skillsets, the system constructs hyper-personalized milestones. It utilizes server-side LLM orchestration to provide accurate roadmaps, connects milestones to optimized learning assets, and scores resumes against job specifications with actionable semantic feedback.",
    techStack: ["React", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "Gemini API"],
    features: [
      "Resume Analysis",
      "Career Roadmaps",
      "Learning Recommendations",
      "Interview Preparation"
    ],
    githubUrl: "https://github.com/Akshaya-cpu",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=600&auto=format&fit=crop",
    category: "Full Stack"
  },
  {
    id: "sign-translator",
    title: "Multilingual Voice & Sign Language Translator",
    description: "An AI-powered application that converts sign language into text and speech while also translating spoken language into sign language videos.",
    longDescription: "Designed to bridge accessibility gaps, this system captures webcam feeds, identifies hand gestures using MediaPipe landmarks, and classifies configurations into text. It integrates a custom TensorFlow/Keras model to achieve low-latency predictions, combined with multi-lingual audio translation and real-time TTS/Whisper support.",
    techStack: ["Python", "TensorFlow", "MediaPipe", "OpenCV", "Whisper", "Sarvam AI", "Streamlit"],
    features: [
      "Real-time Sign Recognition",
      "Voice-to-Text",
      "Text-to-Speech",
      "Multilingual Translation",
      "96.11% Accuracy"
    ],
    githubUrl: "https://github.com/Akshaya-cpu",
    image: "https://images.unsplash.com/photo-1516321165247-4aa89a48be28?q=80&w=600&auto=format&fit=crop",
    category: "AI/ML"
  },
  {
    id: "covid-detection",
    title: "COVID-19 Detection Using Chest X-ray Images",
    description: "Developed a deep learning application that classifies chest X-ray images into COVID-19, Pneumonia, and Normal categories to assist in early disease screening.",
    longDescription: "A deep learning clinical diagnostics project designed to identify pathologies in chest X-ray images. Utilizing Convolutional Neural Networks (CNN) and ResNet50 architectures, the system preprocesses incoming X-ray images, extracts spatial lung features, and outputs classifications separating COVID-19, Pneumonia, and Normal lungs with medical heatmap visualization.",
    techStack: ["Python", "TensorFlow", "CNN", "ResNet50", "OpenCV", "NumPy", "Matplotlib"],
    features: [
      "Upload Chest X-ray",
      "Automatic Disease Classification",
      "CNN Model",
      "ResNet50 Model",
      "Prediction Visualization"
    ],
    githubUrl: "https://github.com/Akshaya-cpu/covid-19-detection-using-x-ray-images",
    image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?q=80&w=600&auto=format&fit=crop",
    category: "Python"
  }
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "exp-credencer",
    role: "Full Stack Developer Intern",
    company: "Credencer Technologies",
    location: "Hyderabad, India",
    period: "May 2025 – October 2025",
    description: [
      "Developed responsive web applications using HTML, CSS, JavaScript and React.",
      "Customized and maintained client websites.",
      "Assisted in frontend and backend development.",
      "Improved website performance and responsiveness.",
      "Collaborated with development teams on real-world projects."
    ],
    skillsLearned: ["HTML", "CSS", "JavaScript", "React", "Python", "Full Stack Development"]
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Programming Languages",
    skills: [
      { name: "Python", level: 100, icon: "terminal", color: "from-blue-500 to-indigo-600" },
      { name: "JavaScript", level: 100, icon: "code-2", color: "from-yellow-400 to-amber-500" }
    ]
  },
  {
    title: "Frontend",
    skills: [
      { name: "HTML", level: 100, icon: "palette", color: "from-orange-400 to-amber-500" },
      { name: "CSS", level: 100, icon: "palette", color: "from-blue-400 to-indigo-500" },
      { name: "React", level: 100, icon: "layers", color: "from-cyan-400 to-blue-500" },
      { name: "Tailwind CSS", level: 100, icon: "palette", color: "from-pink-400 to-rose-500" }
    ]
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", level: 100, icon: "server", color: "from-green-500 to-emerald-600" },
      { name: "Express.js", level: 100, icon: "server", color: "from-green-600 to-teal-600" }
    ]
  },
  {
    title: "Databases",
    skills: [
      { name: "MongoDB", level: 100, icon: "database", color: "from-amber-500 to-orange-500" }
    ]
  },
  {
    title: "AI & ML",
    skills: [
      { name: "Machine Learning", level: 100, icon: "cpu", color: "from-orange-500 to-red-500" },
      { name: "Deep Learning", level: 100, icon: "eye", color: "from-emerald-500 to-teal-500" },
      { name: "TensorFlow", level: 100, icon: "sparkles", color: "from-purple-500 to-pink-500" },
      { name: "OpenCV", level: 100, icon: "eye", color: "from-blue-500 to-cyan-500" },
      { name: "MediaPipe", level: 100, icon: "cpu", color: "from-teal-400 to-green-500" },
      { name: "NLP", level: 100, icon: "terminal", color: "from-pink-500 to-rose-500" }
    ]
  },
  {
    title: "Tools",
    skills: [
      { name: "Git", level: 100, icon: "git-merge", color: "from-red-500 to-orange-500" },
      { name: "GitHub", level: 100, icon: "github", color: "from-gray-600 to-gray-800" },
      { name: "VS Code", level: 100, icon: "terminal", color: "from-blue-600 to-sky-500" },
      { name: "Vercel", level: 100, icon: "zap", color: "from-gray-700 to-gray-950" },
      { name: "Render", level: 100, icon: "zap", color: "from-purple-600 to-indigo-700" }
    ]
  }
];

export const CERTIFICATIONS = [
  { title: "Python Full Stack Development", provider: "Credencer Technologies" },
  { title: "Data Analytics", provider: "Voltas Wave" },
  { title: "Software Testing – Test Engineer Track", provider: "Infosys Springboard" }
];

export const ACHIEVEMENTS = [
  { id: "ach-1", title: "B.Tech Specialization", subtitle: "CSE in AI & ML", value: "2022 – 2026" },
  { id: "ach-2", title: "B.Tech Percentage", subtitle: "Sphoorthy Eng. College", value: "75%" },
  { id: "ach-3", title: "Sign Language Accuracy", subtitle: "Custom CNN Classifier", value: "96.11%" },
  { id: "ach-4", title: "Web development intern", subtitle: "Credencer Technologies", value: "6 Months" }
];

// Fictional metrics removed or hidden in UI
export const TESTIMONIALS: Testimonial[] = [];
export const AI_FACTS: AIFact[] = [];
export const GITHUB_STATS: GithubStats = {
  commits: 0,
  pullRequests: 0,
  repositories: 0,
  stars: 0,
  languages: []
};
