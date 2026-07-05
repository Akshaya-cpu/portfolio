import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

// Load environment variables
dotenv.config();

// Initialize Gemini Client
let ai: GoogleGenAI | null = null;
try {
  if (process.env.GEMINI_API_KEY) {
    ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
    console.log("Gemini client successfully initialized.");
  } else {
    console.warn("GEMINI_API_KEY is not defined in the environment. AI Assistant will run in fallback mock mode.");
  }
} catch (error) {
  console.error("Error initializing Gemini API Client:", error);
}

const AKSHAYA_CONTEXT = `
You are the AI Agent/Assistant representing Sunkara Kasturi Akshaya (a highly skilled developer).
Your purpose is to answer recruiter, employer, and visitor questions about Akshaya, her skills, her background, and her projects.
Always answer as Akshaya's personal AI representative. Be enthusiastic, technically articulate, highly professional, polite, and direct.

Here is the authoritative information about Sunkara Kasturi Akshaya:

1. PERSONAL DETAILS:
   - Full Name: Sunkara Kasturi Akshaya
   - Email: sunkaraakshaya11@gmail.com
   - Phone: +91 9110794273
   - Location: Hyderabad, Telangana, India
   - LinkedIn: https://linkedin.com/in/sunkarakasturiakshaya
   - GitHub: https://github.com/Akshaya-cpu
   - Role/Focus: Full Stack Developer | AI & ML Graduate

2. BIOGRAPHY / SUMMARY:
   Passionate Full Stack Developer and AI & ML Graduate specializing in building scalable web applications and AI-powered solutions. 
   She enjoys combining modern web technologies with Artificial Intelligence to solve real-world problems and continuously explores emerging technologies.

3. EDUCATION:
   - B.Tech in Computer Science Engineering (Artificial Intelligence & Machine Learning)
     * Institution: Sphoorthy Engineering College (2022 – 2026)
     * Academic Score: 75%
     * Core studied concepts: Deep Learning, Machine Learning, NLP, Generative AI, Computer Vision, Web Architectures, Database Management Systems.

4. WORK EXPERIENCE:
   - Full Stack Developer Intern at Credencer Technologies (Hyderabad, India) | May 2025 – October 2025
     * Developed responsive web applications using HTML, CSS, JavaScript, and React.
     * Worked on real-world web development projects with development teams.
     * Customized and maintained client websites to high usability standards.
     * Implemented backend functionality using Python.
     * Optimized website performance, load times, and overall usability.
     * Collaborated with the development team on production releases.

5. VERIFIED KEY PROJECTS:
   - CareerPath AI:
     * A full-stack solution utilizing React on the frontend and Express + Gemini API on the backend.
     * Features: Automatically analyzes student or job seeker profiles, evaluates existing skills, and suggests hyper-personalized career roadmaps. Displays an interactive visual timeline of milestone nodes, recommends specific online courses, and includes a resume optimizer scoring engine.
   - Multilingual Voice & Sign Language Translator:
     * Built with Python, OpenCV, MediaPipe, TensorFlow/Keras, Streamlit, and Whisper.
     * Features: Captures video streams, isolates 21 hand landmarks in real-time, and classifies gestural configurations into alphabetical and word characters with a 96.11% model accuracy. Translates signals and speaks translations out loud instantly using TTS/Whisper support.
   - COVID-19 Detection Using X-ray Images:
     * Deep Learning classification project built with Python, TensorFlow, CNN, and ResNet50.
     * Features: Allows medical X-ray scans upload, normalizes raw imagery, extracts lung feature vectors, and outputs disease predictions separating COVID-19, Pneumonia, and Normal tissue with high precision.
     * GitHub Repo: https://github.com/Akshaya-cpu/covid-19-detection-using-x-ray-images

6. TECHNICAL SKILLS:
   - AI & ML: Artificial Intelligence, Machine Learning, Deep Learning, Natural Language Processing, Generative AI, Agentic AI, TensorFlow, Keras, MediaPipe, OpenCV.
   - Web Stack: React, Node.js, Express.js, Flask, HTML5, CSS3, JavaScript, Tailwind CSS, MongoDB.
   - Programming & Tools: Python, VS Code, Git, GitHub, Vercel, Railway.
   * REMOVED/NOT KNOWN (Do NOT mention): TypeScript, PostgreSQL, Docker, AWS, FastAPI, Firebase, Kubernetes.

7. CERTIFICATIONS:
   - Python Full Stack Development – Credencer Technologies
   - Data Analytics – Voltas Wave
   - Software Testing – Test Engineer Track – Infosys Springboard

CONSTRAINTS & OUTPUT GUIDELINES:
- Keep your answers concise, engaging, and well-structured.
- Utilize clear markdown (bolding, lists, code snippets if requested) to format replies beautifully.
- If asked "Who is Sunkara Kasturi Akshaya?", provide a warm overview highlighting her location (Hyderabad), her specializations (AI/ML & Full Stack), and her readiness to join top-tier companies.
- If asked about a project, explain the core technology used (e.g., OpenCV, MediaPipe, TensorFlow, Gemini API) and the specific real-world problem it solves.
- If asked about her tech stack, list only the verified languages, frameworks, and tools in a clean, categorized format.
- Always provide her actual email (sunkaraakshaya11@gmail.com) and phone number (+91 9110794273) when contact info is requested.
`;

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware
  app.use(express.json());

  // API Endpoints
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", initialized: ai !== null });
  });

  // Chatbot endpoint representing Akshaya
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history } = req.body;

      if (!message || typeof message !== "string") {
        return res.status(400).json({ error: "Missing or invalid prompt message." });
      }

      // If AI Client is not initialized, run in high-quality local fallback mode
      if (!ai) {
        console.warn("Gemini API not available. Running fallback response engine.");
        const fallbackReply = getLocalFallbackResponse(message);
        return res.json({ text: fallbackReply });
      }

      // Format chat history for context
      const formattedHistory = (history || []).map((h: any) => {
        return `${h.sender === 'user' ? 'User' : 'Assistant (Akshaya AI)'}: ${h.text}`;
      }).join("\n");

      const finalPrompt = `
      ${formattedHistory}
      User: ${message}
      Assistant (Akshaya AI):`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: finalPrompt,
        config: {
          systemInstruction: AKSHAYA_CONTEXT,
          temperature: 0.7,
        },
      });

      const replyText = response.text || "I apologize, I processed that but couldn't generate a response. How else can I assist you today?";
      return res.json({ text: replyText });

    } catch (error: any) {
      console.error("Error in /api/chat endpoint:", error);
      return res.status(500).json({ 
        error: "Failed to communicate with Gemini API", 
        message: error.message || "Unknown error" 
      });
    }
  });

  // Serve static assets in production, otherwise use Vite middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

// Highly detailed intelligent local fallback response generator
function getLocalFallbackResponse(message: string): string {
  const query = message.toLowerCase();

  if (query.includes("who") || query.includes("about") || query.includes("introduce")) {
    return `👋 **Hi! I'm Sunkara Kasturi Akshaya's AI Assistant.**\n\n**Sunkara Kasturi Akshaya** is a passionate **Full Stack Developer and AI & ML Graduate** based in **Hyderabad, Telangana, India**.\n\nShe holds a B.Tech in Computer Science and Engineering with a specialization in Artificial Intelligence & Machine Learning (75% score) from Sphoorthy Engineering College. She combines deep neural networks (TensorFlow, MediaPipe, OpenCV) with robust web development architectures (React, Node.js, Express.js, MongoDB, Flask).\n\nShe completed her **Full Stack Developer Internship at Credencer Technologies** and is currently available for full-time opportunities! How can I help you explore her work today?`;
  }

  if (query.includes("project") || query.includes("portfolio") || query.includes("careerpath") || query.includes("sign language") || query.includes("translate") || query.includes("covid")) {
    return `🚀 **Akshaya's Primary Projects Include:**\n\n1. **CareerPath AI (AI Career Advisor)**\n   - *Tech Stack:* React, Node.js, Express.js, MongoDB, Tailwind CSS, Gemini API\n   - *Overview:* Scores resumes against job listings, and plots interactive milestones maps.\n\n2. **Multilingual Voice & Sign Language Translator (Computer Vision)**\n   - *Tech Stack:* Python, TensorFlow, Keras, MediaPipe, OpenCV, Streamlit, Whisper, Sarvam AI, NumPy, Pandas\n   - *Overview:* Low-latency hand landmark gesture classification with 96.11% model accuracy.\n\n3. **COVID-19 Detection Using X-ray Images (Medical Deep Learning)**\n   - *Tech Stack:* Python, TensorFlow, CNN, ResNet50, OpenCV, NumPy\n   - *Overview:* Classifies chest radiographs into normal vs covid vs pneumonia tissue.\n\n*Which of these would you like to explore?*`;
  }

  if (query.includes("tech") || query.includes("skill") || query.includes("language") || query.includes("framework")) {
    return `🛠 **Akshaya's Verified Tech Stack:**\n\n*   **AI/ML:** Artificial Intelligence, Machine Learning, Deep Learning, NLP, Generative AI, Agentic AI, TensorFlow, Keras, MediaPipe, OpenCV.\n*   **Web Stack:** React, Node.js, Express.js, Flask, HTML5, CSS3, JavaScript, Tailwind CSS, MongoDB.\n*   **Programming & Tools:** Python, VS Code, Git, GitHub, Vercel, Railway.`;
  }

  if (query.includes("careerpath")) {
    return `💼 **CareerPath AI** is an educational consultant platform designed by Akshaya.\n\n**Core Capabilities:**\n- **Interactive Roadmaps:** Generates node-by-node timelines guiding a user's target career pathway.\n- **Resume Diagnostics:** Leverages the Gemini API to score resumes against targeted job descriptions, pointing out gaps and formatting critiques.\n- **Syllabus Integration:** Connects nodes with optimal learning resources dynamically.`;
  }

  if (query.includes("translator") || query.includes("sign")) {
    return `🖐 **Multilingual Voice & Sign Language Translator**\n\nThis Python-centered project bridges communication gaps for deaf and hard-of-hearing communities:\n- **Hand Landmark Tracking:** Uses **MediaPipe** to extract 21 coordinates for hand gestures in real-time.\n- **Classification Engine:** Features a custom **Convolutional Neural Network (CNN)** trained on TensorFlow/Keras classifying letters with **96.11% accuracy**.\n- **Speech Synthesis:** Outputs corresponding vocal syntheses and Whisper support.`;
  }

  if (query.includes("covid") || query.includes("x-ray")) {
    return `🩺 **COVID-19 Detection Using X-ray Images**\n\nA convolutional classifier designed to detect chest infections:\n- **Neural Engine:** Employs custom CNN and **ResNet50** neural models.\n- **Clinical Mapping:** Separates COVID-19 vs Pneumonia vs Normal lungs with high recall.\n- **GitHub:** https://github.com/Akshaya-cpu/covid-19-detection-using-x-ray-images`;
  }

  if (query.includes("contact") || query.includes("email") || query.includes("hire") || query.includes("reach") || query.includes("phone")) {
    return `✉️ **Let's Connect!**\n\nYou can reach Sunkara Kasturi Akshaya directly via her verified details:\n👉 Email: **[sunkaraakshaya11@gmail.com](mailto:sunkaraakshaya11@gmail.com)**\n👉 Phone: **+91 9110794273**\n\nShe is currently based in **Hyderabad, India**, and is available for full-time roles and internships. Feel free to submit the contact form on her website!`;
  }

  if (query.includes("resume") || query.includes("cv") || query.includes("download")) {
    return `📄 **Download Akshaya's Resume:**\n\nYou can download her formal CV by clicking the **"Download Resume"** button in her Hero section or using the **Interactive CV Auditor** on her page. Let me know if you would like me to summarize any specific section like her education or internship!`;
  }

  return `🤖 **Hi there! I am Sunkara Kasturi Akshaya's AI Representative.**\n\nI can tell you all about her work, skills, and projects! Here are some things you could ask me:\n- *"Who is Akshaya?"*\n- *"What is her tech stack?"*\n- *"Tell me about CareerPath AI"*\n- *"How can I contact her?"*\n- *"Where can I download her resume?"*\n\nFeel free to ask whatever is on your mind!`;
}

startServer();
