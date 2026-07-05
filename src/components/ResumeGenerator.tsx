import { useState } from "react";
import { PORTFOLIO_OWNER } from "../data";
import { FileText, Download, CheckCircle2, Award, Briefcase, GraduationCap } from "lucide-react";

export default function ResumeGenerator() {
  const [highlightFilter, setHighlightFilter] = useState<"none" | "ai" | "web" | "python">("none");
  const [isDownloading, setIsDownloading] = useState(false);

  const handleSimulateDownload = () => {
    setIsDownloading(true);
    setTimeout(() => {
      setIsDownloading(false);
      const mockContent = `
==================================================
RESUME: SUNKARA KASTURI AKSHAYA
==================================================
Email: sunkaraakshaya11@gmail.com
Phone: +91 9110794273
Location: Hyderabad, Telangana, India
GitHub: https://github.com/Akshaya-cpu
LinkedIn: https://linkedin.com/in/sunkarakasturiakshaya

PROFESSIONAL EXPERIENCE:
------------------------
1. Full Stack Developer Intern at Credencer Technologies
   Period: May 2025 – October 2025
   - Developed responsive web applications using HTML, CSS, JavaScript, and React.
   - Worked on real-world web development projects.
   - Customized and maintained websites.
   - Implemented backend functionality using Python.
   - Optimized website performance and usability.
   - Collaborated with the development team.

EDUCATION:
----------
- B.Tech in Computer Science Engineering (Artificial Intelligence & Machine Learning)
  Institution: Sphoorthy Engineering College (2022 – 2026)
  Academic Percentage: 75%

CERTIFICATIONS:
---------------
- Python Full Stack Development – Credencer Technologies
- Data Analytics – Voltas Wave
- Software Testing – Test Engineer Track – Infosys Springboard

KEY PROJECTS:
-------------
1. CareerPath AI
   Tech Stack: React, Node.js, Express.js, MongoDB, Tailwind CSS, Gemini API
   - Scores resumes against job descriptions and outputs node-by-node timelines.

2. Multilingual Voice & Sign Language Translator
   Tech Stack: Python, TensorFlow, Keras, MediaPipe, OpenCV, Streamlit, Whisper, Sarvam AI, NumPy, Pandas
   - Low-latency 21-point hand landmark gesture classification with 96.11% model accuracy.

3. COVID-19 Detection Using X-ray Images
   Tech Stack: Python, TensorFlow, CNN, ResNet50, OpenCV, NumPy
   - Multi-pathology medical image classifier.

TECHNICAL SKILLS:
-----------------
- AI & ML: Artificial Intelligence, Machine Learning, Deep Learning, NLP, Generative AI, Agentic AI, TensorFlow, Keras, MediaPipe, OpenCV
- Web Stack: React, Node.js, Express.js, Flask, HTML5, CSS3, JavaScript, Tailwind CSS, MongoDB
- Programming & Tools: Python, VS Code, Git, GitHub, Vercel, Railway
==================================================
`;
      const blob = new Blob([mockContent], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "Sunkara_Kasturi_Akshaya_Resume.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }, 1200);
  };

  const handleViewResume = () => {
    const printWindow = window.open("", "_blank");
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>Sunkara Kasturi Akshaya - Resume</title>
            <style>
              body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; padding: 40px; color: #1e293b; max-width: 800px; margin: 0 auto; line-height: 1.6; background: #fafafa; }
              .card { background: white; padding: 40px; border-radius: 8px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1); border: 1px solid #e2e8f0; }
              h1 { border-bottom: 3px solid #0f766e; padding-bottom: 10px; margin-bottom: 15px; font-size: 28px; color: #0f766e; }
              h2 { border-bottom: 1px solid #cbd5e1; padding-bottom: 5px; margin-top: 25px; margin-bottom: 15px; font-size: 18px; color: #0f766e; text-transform: uppercase; letter-spacing: 0.05em; }
              ul { padding-left: 20px; }
              li { margin-bottom: 6px; font-size: 14px; }
              .header-meta { font-family: monospace; color: #475569; font-size: 13px; margin-bottom: 25px; line-height: 1.5; }
              .project-title, .exp-title { font-weight: 700; color: #0f172a; font-size: 15px; }
              .right-align { float: right; font-family: monospace; color: #475569; font-size: 13px; }
              p { font-size: 14px; margin: 4px 0; }
              strong { color: #0f172a; }
            </style>
          </head>
          <body>
            <div class="card">
              <h1>SUNKARA KASTURI AKSHAYA</h1>
              <div class="header-meta">
                Email: sunkaraakshaya11@gmail.com | Phone: +91 9110794273<br/>
                Location: Hyderabad, India | LinkedIn: linkedin.com/in/sunkarakasturiakshaya | GitHub: github.com/Akshaya-cpu
              </div>
              
              <h2>Professional Summary</h2>
              <p>Passionate Full Stack Developer and AI & ML graduate with experience building intelligent web applications, machine learning solutions, and scalable full-stack applications. I enjoy solving real-world problems using Artificial Intelligence, Python, React, and modern web technologies.</p>

              <h2>Professional Experience</h2>
              <div style="margin-bottom: 20px;">
                <span class="right-align">May 2025 – October 2025</span>
                <span class="exp-title">Full Stack Developer Intern</span><br/>
                <strong>Credencer Technologies, Hyderabad</strong>
                <ul>
                  <li>Developed multiple responsive websites using HTML, CSS, JavaScript, and React.</li>
                  <li>Worked on real-world web development projects, customizing and maintaining client applications.</li>
                  <li>Implemented backend functionality using Python to automate business workflows.</li>
                  <li>Optimized website performance and usability across diverse target devices.</li>
                  <li>Collaborated with the development team to test and refine interactive components.</li>
                </ul>
              </div>

              <h2>Education</h2>
              <div>
                <span class="right-align">2022 – 2026</span>
                <span class="exp-title">B.Tech in Computer Science Engineering (Artificial Intelligence & Machine Learning)</span><br/>
                Sphoorthy Engineering College, Hyderabad (Academic Index: 75%)
              </div>

              <h2>Key Projects</h2>
              <div style="margin-bottom: 15px;">
                <span class="project-title">CareerPath AI</span> (React, Node.js, Express, MongoDB, Gemini API)
                <p>An AI-driven career advisor that parses, scores, and audits resumes against target job descriptions in real-time, outputting dynamic development paths.</p>
              </div>
              <div style="margin-bottom: 15px;">
                <span class="project-title">Multilingual Voice & Sign Language Translator</span> (Python, TensorFlow, MediaPipe, OpenCV, Streamlit, Whisper, Sarvam AI)
                <p>A low-latency hand gesture-to-speech classification engine utilizing MediaPipe hand landmarks and TensorFlow CNN classifiers with 96.11% model accuracy.</p>
              </div>
              <div>
                <span class="project-title">COVID-19 Detection Using Chest X-ray Images</span> (Python, TensorFlow, CNN, ResNet50, OpenCV)
                <p>A highly responsive medical image classifier built to detect multi-pathology anomalies with high clinical diagnostics confidence.</p>
              </div>

              <h2>Technical Skills</h2>
              <p><strong>AI & ML:</strong> Machine Learning, Deep Learning, NLP, Computer Vision, Generative AI, TensorFlow, OpenCV, MediaPipe</p>
              <p><strong>Web Stacks:</strong> React, Node.js, Express.js, HTML5, CSS3, JavaScript, Tailwind CSS, MongoDB</p>
              <p><strong>Tools:</strong> Python, Git, GitHub, VS Code, Vercel, Render</p>

              <h2>Certifications</h2>
              <ul>
                <li>Python Full Stack Development – Credencer Technologies</li>
                <li>Data Analytics – Voltas Wave</li>
                <li>Software Testing – Infosys Springboard</li>
              </ul>
            </div>
          </body>
        </html>
      `);
      printWindow.document.close();
    } else {
      alert("Please allow popups to view the formatted resume!");
    }
  };

  const getHighlightClass = (type: "ai" | "web" | "python") => {
    if (highlightFilter === "none") return "text-gray-300 transition-all";
    if (highlightFilter === type) {
      return "text-slate-950 bg-teal-300 px-1 py-0.5 rounded font-extrabold shadow-[0_0_10px_rgba(45,212,191,0.6)] transition-all scale-105 inline-block";
    }
    return "text-gray-500 opacity-60 transition-all line-through";
  };

  return (
    <div className="w-full flex flex-col gap-6" id="resume-container">
      {/* Filters Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900/60 p-4 rounded-xl border border-white/5">
        <div className="flex items-center gap-2">
          <FileText className="w-4.5 h-4.5 text-teal-400" />
          <span className="text-xs font-mono font-bold text-gray-300">INTERACTIVE CV AUDITOR</span>
        </div>

        {/* Filter Presets */}
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: "none", label: "Normal CV View" },
            { id: "ai", label: "Highlight AI/ML" },
            { id: "web", label: "Highlight Web Stack" },
            { id: "python", label: "Highlight Python Specialist" }
          ].map((filt) => (
            <button
              key={filt.id}
              onClick={() => setHighlightFilter(filt.id as any)}
              className={`px-3 py-1.5 rounded text-[11px] font-mono transition-all cursor-pointer ${
                highlightFilter === filt.id
                  ? "bg-teal-500 text-slate-950 font-bold"
                  : "bg-slate-950 text-gray-400 hover:text-white"
              }`}
            >
              {filt.label}
            </button>
          ))}
        </div>

        {/* Actions Group */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleViewResume}
            className="px-3 py-1.5 bg-slate-950 border border-white/10 text-gray-300 font-bold rounded text-xs hover:text-white hover:border-teal-500/40 transition-all cursor-pointer"
          >
            View Resume
          </button>
          <button
            onClick={handleSimulateDownload}
            disabled={isDownloading}
            className="px-3.5 py-1.5 bg-gradient-to-r from-teal-500 to-blue-600 text-slate-950 font-bold rounded text-xs transition-all hover:scale-105 flex items-center gap-1.5 cursor-pointer"
          >
            <Download className={`w-3.5 h-3.5 ${isDownloading ? "animate-spin" : ""}`} />
            {isDownloading ? "Formatting PDF..." : "Download Resume PDF"}
          </button>
        </div>
      </div>

      {/* Styled Interactive Resume Sheet */}
      <div className="bg-slate-950 border border-white/10 rounded-2xl p-6 md:p-8 font-sans shadow-2xl relative overflow-hidden">
        {/* Absolute branding background labels */}
        <div className="absolute top-0 right-0 p-4 text-[10px] font-mono text-teal-400/20 tracking-widest pointer-events-none select-none uppercase">
          {PORTFOLIO_OWNER.name} - B.Tech Graduate
        </div>

        {/* Header section */}
        <div className="border-b border-white/10 pb-6 mb-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-white font-display tracking-tight">
                {PORTFOLIO_OWNER.name}
              </h3>
              <p className="text-sm font-mono text-teal-400 font-semibold mt-1">
                Full Stack Developer | AI & ML Graduate
              </p>
            </div>
            <div className="text-left md:text-right font-mono text-xs text-gray-400 space-y-1">
              <div>📍 {PORTFOLIO_OWNER.location}</div>
              <div>✉️ <a href={`mailto:${PORTFOLIO_OWNER.email}`} className="hover:text-teal-400 underline">{PORTFOLIO_OWNER.email}</a></div>
              <div>📞 {PORTFOLIO_OWNER.phone}</div>
            </div>
          </div>
        </div>

        {/* Resume Core Contents split */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Left Column: Experience & Education */}
          <div className="md:col-span-8 space-y-6">
            
            {/* Experience Section */}
            <div>
              <div className="flex items-center gap-2 mb-3 pb-1 border-b border-white/5">
                <Briefcase className="w-4 h-4 text-teal-400" />
                <h4 className="text-sm font-mono font-bold text-white uppercase tracking-wider">Professional Experience</h4>
              </div>

              <div className="space-y-5">
                <div>
                  <div className="flex justify-between items-start text-xs font-mono">
                    <span className="font-bold text-white text-sm">Full Stack Developer Intern</span>
                    <span className="text-teal-400">May 2025 – October 2025</span>
                  </div>
                  <div className="text-xs font-semibold text-gray-400 mt-0.5">Credencer Technologies (Hyderabad, India)</div>
                  
                  <ul className="list-disc pl-4 mt-2 text-xs space-y-1.5 leading-relaxed text-gray-300">
                    <li>
                      Developed responsive web applications using{" "}
                      <span className={getHighlightClass("web")}>HTML</span>,{" "}
                      <span className={getHighlightClass("web")}>CSS</span>,{" "}
                      <span className={getHighlightClass("web")}>JavaScript</span>, and{" "}
                      <span className={getHighlightClass("web")}>React</span>.
                    </li>
                    <li>Worked on real-world web development projects with teams.</li>
                    <li>Customized and maintained client websites to high usability standards.</li>
                    <li>
                      Implemented backend web functionality using{" "}
                      <span className={getHighlightClass("python")}>Python</span>.
                    </li>
                    <li>Optimized website performance, load-speeds, and responsiveness.</li>
                    <li>Collaborated productively with the core development team.</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Education Section */}
            <div>
              <div className="flex items-center gap-2 mb-3 pb-1 border-b border-white/5">
                <GraduationCap className="w-4 h-4 text-teal-400" />
                <h4 className="text-sm font-mono font-bold text-white uppercase tracking-wider">Academic Education</h4>
              </div>

              <div>
                <div className="flex justify-between items-start text-xs font-mono">
                  <span className="font-bold text-white text-sm">B.Tech in Computer Science Engineering</span>
                  <span className="text-teal-400">2022 – 2026</span>
                </div>
                <div className="text-xs text-gray-400 mt-0.5">
                  Sphoorthy Engineering College | Specialization:{" "}
                  <span className={getHighlightClass("ai")}>Artificial Intelligence & Machine Learning</span>
                </div>
                <p className="text-[11px] text-gray-400 mt-2 leading-relaxed">
                  Focusing on emerging technologies with a solid academic percentage of **75%**. Highly studied topics include computer vision tracking pipelines, neural architectures, data modeling, and conversational AI agents.
                </p>
              </div>
            </div>

          </div>

          {/* Right Column: Skills & Accomplishments */}
          <div className="md:col-span-4 space-y-6">
            
            {/* Skills grid summary */}
            <div>
              <div className="flex items-center gap-2 mb-3 pb-1 border-b border-white/5">
                <Award className="w-4 h-4 text-teal-400" />
                <h4 className="text-sm font-mono font-bold text-white uppercase tracking-wider">CV Keywords</h4>
              </div>

              <div className="space-y-4">
                <div>
                  <h5 className="text-[10px] font-mono text-gray-400 uppercase tracking-wider mb-1.5">AI/ML Core</h5>
                  <div className="flex flex-wrap gap-1">
                    {["Artificial Intelligence", "Machine Learning", "Deep Learning", "NLP", "Generative AI", "Agentic AI", "TensorFlow", "MediaPipe", "OpenCV"].map((sk) => {
                      const hlType = sk === "Python" || sk === "OpenCV" || sk === "MediaPipe" ? "python" : "ai";
                      return (
                        <span key={sk} className={getHighlightClass(hlType as any)}>
                          {sk}
                        </span>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <h5 className="text-[10px] font-mono text-gray-400 uppercase tracking-wider mb-1.5">Web Stack</h5>
                  <div className="flex flex-wrap gap-1">
                    {["React", "Node.js", "Express.js", "Flask", "HTML5", "CSS3", "JavaScript", "Tailwind CSS", "MongoDB"].map((sk) => (
                      <span key={sk} className={getHighlightClass("web")}>
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h5 className="text-[10px] font-mono text-gray-400 uppercase tracking-wider mb-1.5">Python & Tools</h5>
                  <div className="flex flex-wrap gap-1">
                    {["Python", "VS Code", "Git", "GitHub", "Vercel", "Railway"].map((sk) => (
                      <span key={sk} className={getHighlightClass("python")}>
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Achievements highlight list */}
            <div>
              <div className="flex items-center gap-2 mb-3 pb-1 border-b border-white/5">
                <CheckCircle2 className="w-4 h-4 text-teal-400" />
                <h4 className="text-sm font-mono font-bold text-white uppercase tracking-wider">Milestones</h4>
              </div>

              <ul className="space-y-2 text-xs text-gray-400 leading-relaxed">
                <li className="flex gap-2 items-start">
                  <span className="text-teal-400 font-bold shrink-0">✓</span>
                  <span><strong>96.11% model accuracy</strong> on the Sign Language Translator project.</span>
                </li>
                <li className="flex gap-2 items-start">
                  <span className="text-teal-400 font-bold shrink-0">✓</span>
                  <span><strong>75% Academic Score</strong> maintained throughout B.Tech semesters.</span>
                </li>
                <li className="flex gap-2 items-start">
                  <span className="text-teal-400 font-bold shrink-0">✓</span>
                  <span><strong>6 Months Internship</strong> completed at Credencer Technologies.</span>
                </li>
              </ul>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
