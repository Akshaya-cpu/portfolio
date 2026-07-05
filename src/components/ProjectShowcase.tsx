import React, { useState, useRef, useEffect, FormEvent } from "react";
import { Project } from "../types";
import { PROJECTS } from "../data";
import { 
  Sparkles, 
  Code2, 
  Globe, 
  Cpu, 
  Eye, 
  CheckCircle2, 
  Play, 
  FileText, 
  RefreshCw, 
  Volume2, 
  Upload, 
  Activity, 
  ShieldAlert, 
  Heart 
} from "lucide-react";

export default function ProjectShowcase() {
  const [activeProject, setActiveProject] = useState<Project>(PROJECTS[0]);
  const [demoState, setDemoState] = useState<"info" | "live">("live");

  // ==========================================
  // 1. CareerPath AI States
  // ==========================================
  const [careerInput, setCareerInput] = useState("AI Engineer");
  const [generatedNodes, setGeneratedNodes] = useState<string[]>([]);
  const [isGeneratingPath, setIsGeneratingPath] = useState(false);
  const [resumeText, setResumeText] = useState("");
  const [resumeScore, setResumeScore] = useState<number | null>(null);
  const [resumeFeedback, setResumeFeedback] = useState<string[]>([]);
  const [isScoringResume, setIsScoringResume] = useState(false);

  // ==========================================
  // 2. Multilingual Sign Language Translator States
  // ==========================================
  const [selectedGesture, setSelectedGesture] = useState<string>("A");
  const [landmarksVisible, setLandmarksVisible] = useState(true);
  const [isTranslating, setIsTranslating] = useState(false);
  const [translationLog, setTranslationLog] = useState<string[]>(["A", "K", "S", "H", "A", "Y", "A"]);
  const [speechEnabled, setSpeechEnabled] = useState(true);
  const [translationLanguage, setTranslationLanguage] = useState<string>("English");

  // ==========================================
  // 3. COVID-19 Detection States
  // ==========================================
  const [selectedXrayType, setSelectedXrayType] = useState<"covid" | "pneumonia" | "normal">("covid");
  const [isScanningXray, setIsScanningXray] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [scanPredictions, setScanPredictions] = useState<{
    label: "COVID-19 Positive" | "Pneumonia" | "Normal Lungs";
    covidProb: number;
    pneumoniaProb: number;
    normalProb: number;
    precision: number;
    recall: number;
  } | null>({
    label: "COVID-19 Positive",
    covidProb: 94.2,
    pneumoniaProb: 4.1,
    normalProb: 1.7,
    precision: 97.4,
    recall: 96.8
  });

  // Automatically sync active project state adjustments
  useEffect(() => {
    setDemoState("live");
  }, [activeProject]);

  // Generate career path nodes
  useEffect(() => {
    handleGenerateCareerPath(careerInput);
  }, []);

  const handleGenerateCareerPath = (target: string) => {
    setIsGeneratingPath(true);
    setGeneratedNodes([]);
    setTimeout(() => {
      const coreNodes = [
        `Phase 1: Foundations of ${target} & Core Mathematics (Linear Algebra, Probabilities)`,
        `Phase 2: Python Software Engineering, Algorithms & Database Management`,
        `Phase 3: Deep Learning, CNNs, Generative Models & MediaPipe Implementations`,
        `Phase 4: Full Stack Orchestration with React, Node.js, Express & MongoDB Integration`,
        `Phase 5: Production Deployment, CI/CD Pipeline Configuration, and Performance Optimizations`
      ];
      setGeneratedNodes(coreNodes);
      setIsGeneratingPath(false);
    }, 1000);
  };

  const handleScoreResume = (e: FormEvent) => {
    e.preventDefault();
    if (!resumeText.trim()) return;
    setIsScoringResume(true);
    setTimeout(() => {
      const normalizedText = resumeText.toLowerCase();
      let score = 55;
      const findings: string[] = [];

      if (normalizedText.includes("python")) {
        score += 15;
        findings.push("✓ Core Match: Strong programming core (Python) detected.");
      } else {
        findings.push("✗ Missing keyword: 'Python' is highly required.");
      }

      if (normalizedText.includes("react")) {
        score += 15;
        findings.push("✓ Frontend Match: React application patterns verified.");
      } else {
        findings.push("⚠ Gap: Highlight React competencies to match modern frontend requirements.");
      }

      if (normalizedText.includes("mongodb") || normalizedText.includes("express") || normalizedText.includes("node")) {
        score += 10;
        findings.push("✓ Database/Backend Match: Node.js / MongoDB database logic present.");
      }

      if (normalizedText.includes("tensorflow") || normalizedText.includes("keras") || normalizedText.includes("machine learning")) {
        score += 10;
        findings.push("✓ AI Specialty: Machine Learning framework vocabulary present.");
      }

      score = Math.min(score, 100);
      setResumeScore(score);
      setResumeFeedback(findings);
      setIsScoringResume(false);
    }, 900);
  };

  // Sign Language Gesture Presets with landmark coordinates
  const GESTURE_LANDMARKS: Record<string, { desc: string; translation: Record<string, string>; coordinates: [number, number][] }> = {
    "A": {
      desc: "Closed fist, thumb resting flat against the side of the index finger.",
      translation: { "English": "A", "Hindi": "अ", "Telugu": "ఆ", "Spanish": "A" },
      coordinates: [[150, 240], [140, 210], [130, 185], [135, 155], [148, 140], [158, 150], [155, 175], [162, 185], [165, 160], [172, 150], [175, 175], [178, 185], [182, 165], [188, 158], [190, 175], [191, 185], [198, 170], [202, 165], [201, 180], [195, 205], [170, 240]]
    },
    "K": {
      desc: "Index and middle fingers extended straight up like a V, thumb pointing vertically.",
      translation: { "English": "K", "Hindi": "क", "Telugu": "క", "Spanish": "K" },
      coordinates: [[150, 240], [135, 200], [120, 165], [115, 120], [112, 85], [145, 175], [142, 130], [140, 95], [138, 70], [160, 180], [172, 185], [170, 200], [172, 215], [180, 182], [188, 188], [185, 200], [182, 212], [195, 185], [198, 192], [192, 205], [170, 240]]
    },
    "S": {
      desc: "Fist with the thumb resting horizontally across the front of the curled fingers.",
      translation: { "English": "S", "Hindi": "स", "Telugu": "స", "Spanish": "S" },
      coordinates: [[150, 240], [140, 210], [150, 190], [165, 185], [180, 185], [190, 190], [158, 155], [165, 150], [172, 152], [178, 155], [182, 160], [188, 162], [192, 165], [198, 170], [201, 175], [195, 205], [185, 215], [175, 222], [165, 228], [158, 235], [170, 240]]
    },
    "H": {
      desc: "Index and middle fingers extended parallel and horizontally to the side, thumb tucked.",
      translation: { "English": "H", "Hindi": "ह", "Telugu": "హ", "Spanish": "H" },
      coordinates: [[150, 240], [130, 220], [145, 190], [170, 182], [195, 175], [142, 172], [168, 165], [190, 158], [210, 152], [150, 150], [162, 142], [175, 140], [185, 142], [155, 132], [165, 128], [172, 125], [178, 128], [160, 118], [168, 112], [172, 115], [170, 240]]
    },
    "Y": {
      desc: "Pinky and thumb fully extended, other fingers folded flat against palm.",
      translation: { "English": "Y", "Hindi": "य", "Telugu": "య", "Spanish": "Y" },
      coordinates: [[150, 240], [120, 210], [95, 185], [75, 165], [60, 145], [158, 180], [162, 192], [160, 202], [155, 212], [170, 180], [172, 190], [170, 200], [165, 210], [182, 180], [185, 190], [182, 200], [178, 210], [195, 182], [212, 165], [228, 148], [170, 240]]
    }
  };

  const handleSpeakGesture = (char: string) => {
    if (!speechEnabled) return;
    try {
      const languageText = GESTURE_LANDMARKS[char]?.translation[translationLanguage] || char;
      const utterance = new SpeechSynthesisUtterance(`Classifying character as ${languageText}`);
      utterance.rate = 1.0;
      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.warn("Speech Synthesis API blocked or not supported in frame", e);
    }
  };

  const triggerGestureDetection = (char: string) => {
    setSelectedGesture(char);
    setIsTranslating(true);
    setTimeout(() => {
      setIsTranslating(false);
      const translatedChar = GESTURE_LANDMARKS[char]?.translation[translationLanguage] || char;
      setTranslationLog((prev) => {
        const next = [...prev, translatedChar];
        if (next.length > 10) next.shift();
        return next;
      });
      handleSpeakGesture(char);
    }, 400);
  };

  // COVID-19 X-ray diagnostic scan logic
  const handleXrayDiagnosisScan = (type: "covid" | "pneumonia" | "normal") => {
    setIsScanningXray(true);
    setScanPredictions(null);
    setTimeout(() => {
      setIsScanningXray(false);
      if (type === "covid") {
        setScanPredictions({
          label: "COVID-19 Positive",
          covidProb: 98.4,
          pneumoniaProb: 1.2,
          normalProb: 0.4,
          precision: 97.8,
          recall: 98.1
        });
      } else if (type === "pneumonia") {
        setScanPredictions({
          label: "Pneumonia",
          covidProb: 0.8,
          pneumoniaProb: 96.7,
          normalProb: 2.5,
          precision: 95.9,
          recall: 96.2
        });
      } else {
        setScanPredictions({
          label: "Normal Lungs",
          covidProb: 0.2,
          pneumoniaProb: 0.5,
          normalProb: 99.3,
          precision: 99.1,
          recall: 98.7
        });
      }
    }, 1200);
  };

  // Mock upload trigger
  const triggerMockUpload = () => {
    setUploadedFileName("chest_xray_scan_0428.png");
    handleXrayDiagnosisScan("covid");
  };

  return (
    <div className="w-full flex flex-col gap-6" id="project-showcase-root">
      {/* Project Selection Tabs */}
      <div className="flex flex-wrap gap-2 justify-center border-b border-white/5 pb-4">
        {PROJECTS.map((proj) => {
          const isSelected = activeProject.id === proj.id;
          return (
            <button
              key={proj.id}
              onClick={() => {
                setActiveProject(proj);
                setDemoState("live");
              }}
              className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-all flex items-center gap-2 border cursor-pointer ${
                isSelected
                  ? "bg-gradient-to-r from-teal-500/20 to-blue-500/10 border-teal-500 text-white shadow-[0_0_15px_rgba(20,184,166,0.15)]"
                  : "bg-slate-900/50 border-white/5 text-gray-400 hover:text-white hover:bg-slate-900"
              }`}
              id={`tab-btn-${proj.id}`}
            >
              {proj.category === "AI/ML" && <Cpu className="w-4 h-4 text-emerald-400" />}
              {proj.category === "Full Stack" && <Sparkles className="w-4 h-4 text-purple-400" />}
              {proj.category === "Python" && <Code2 className="w-4 h-4 text-blue-400" />}
              {proj.title}
            </button>
          );
        })}
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Project Meta Details (Left Panel) */}
        <div className="lg:col-span-5 flex flex-col justify-between p-6 rounded-2xl glass-panel-heavy border border-white/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-teal-500/5 rounded-full filter blur-2xl pointer-events-none"></div>

          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="px-2.5 py-1 text-[10px] font-mono rounded bg-teal-950/40 text-teal-400 border border-teal-500/20 uppercase font-semibold">
                {activeProject.category}
              </span>
              <span className="text-[10px] text-gray-400 font-mono tracking-wider">
                PRODUCTION READY
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold font-display text-white mb-3 tracking-tight">
              {activeProject.title}
            </h3>

            <p className="text-gray-300 text-xs sm:text-sm leading-relaxed mb-4">
              {activeProject.description}
            </p>

            <div className="space-y-4 mb-6">
              <div>
                <h4 className="text-[10px] font-mono text-gray-400 uppercase tracking-wider mb-2 font-bold">Key Deliverables</h4>
                <ul className="space-y-1.5">
                  {activeProject.features.map((feat, idx) => (
                    <li key={idx} className="text-xs text-gray-300 flex items-start gap-2 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-[10px] font-mono text-gray-400 uppercase tracking-wider mb-2 font-bold font-mono">Verified Stack</h4>
                <div className="flex flex-wrap gap-1.5">
                  {activeProject.techStack.map((tech) => (
                    <span 
                      key={tech} 
                      className="px-2 py-0.5 text-[10px] font-mono text-gray-300 bg-slate-900 border border-white/5 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-white/5 flex flex-wrap gap-3 items-center justify-between">
            <button 
              onClick={() => setDemoState(demoState === "info" ? "live" : "info")}
              className="px-4 py-2 text-xs font-mono font-bold rounded-lg bg-teal-500 hover:bg-teal-400 text-slate-950 transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              {demoState === "live" ? "View Blueprint" : "Launch Interactive Console"}
            </button>

            <div className="flex gap-2 font-mono text-xs text-gray-400">
              {activeProject.githubUrl && (
                <a 
                  href={activeProject.githubUrl} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="p-2 bg-slate-900 border border-white/5 rounded-lg hover:border-teal-500/40 hover:text-teal-400 transition-all flex items-center justify-center"
                  title="View GitHub Repository"
                >
                  <Code2 className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Interactive Playgrounds Sandbox (Right Panel) */}
        <div className="lg:col-span-7 rounded-2xl bg-slate-950 border border-white/10 overflow-hidden flex flex-col justify-between">
          
          {demoState === "info" ? (
            /* Long Description view */
            <div className="p-6 flex-1 flex flex-col justify-between h-full">
              <div>
                <div className="flex items-center justify-between mb-4 pb-2 border-b border-white/5">
                  <span className="text-xs font-mono text-gray-400">ARCHITECTURAL SYSTEM OVERVIEW</span>
                  <span className="text-xs font-mono text-teal-400">COMPLIANT</span>
                </div>
                <div className="relative rounded-lg overflow-hidden h-44 mb-4">
                  <img 
                    src={activeProject.image} 
                    alt={activeProject.title} 
                    className="w-full h-full object-cover opacity-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent"></div>
                </div>
                <h4 className="text-white text-sm font-bold font-display mb-1.5">Model Topology</h4>
                <p className="text-xs text-gray-300 leading-relaxed">
                  {activeProject.longDescription}
                </p>
              </div>
              <button 
                onClick={() => setDemoState("live")}
                className="mt-6 w-full text-center py-2 text-xs font-mono font-bold rounded-lg bg-slate-900 border border-teal-500/20 hover:border-teal-500 text-teal-400 transition-all cursor-pointer"
              >
                Launch Sandbox Simulation
              </button>
            </div>
          ) : (
            /* Interactive Sandbox views */
            <div className="flex-1 flex flex-col h-full">
              
              {/* Sandbox header */}
              <div className="bg-slate-900/60 px-4 py-3 border-b border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-teal-500 animate-pulse"></span>
                  <span className="text-xs font-mono text-teal-400 font-bold uppercase tracking-wider">{activeProject.id} PREVIEW ENGINE</span>
                </div>
                <span className="text-[10px] font-mono text-gray-500">v1.0.0</span>
              </div>

              {/* Sandbox View Container */}
              <div className="p-5 flex-1 flex flex-col justify-between min-h-[360px]">
                
                {/* 1. CAREERPATH AI INTERACTIVE SANDBOX */}
                {activeProject.id === "careerpath-ai" && (
                  <div className="flex-1 flex flex-col gap-4">
                    <div className="bg-slate-900/50 p-3.5 rounded-lg border border-white/5">
                      <label className="block text-xs font-semibold text-gray-300 mb-1.5 font-mono">
                        Target Career Pathway:
                      </label>
                      <div className="flex gap-2">
                        <input 
                          type="text"
                          value={careerInput}
                          onChange={(e) => setCareerInput(e.target.value)}
                          placeholder="e.g. AI Engineer, Python Specialist..."
                          className="flex-1 bg-slate-950 border border-white/10 rounded px-3 py-1.5 text-xs text-white focus:outline-none focus:border-teal-500 font-mono"
                        />
                        <button 
                          onClick={() => handleGenerateCareerPath(careerInput)}
                          disabled={isGeneratingPath}
                          className="px-3.5 py-1.5 bg-teal-500 text-slate-950 font-bold rounded text-xs transition-all hover:bg-teal-400 flex items-center gap-1 shrink-0 cursor-pointer"
                        >
                          <RefreshCw className={`w-3.5 h-3.5 ${isGeneratingPath ? "animate-spin" : ""}`} />
                          Generate Node
                        </button>
                      </div>
                    </div>

                    {/* Nodes timelines */}
                    <div className="flex-1 bg-slate-950 p-4 rounded-lg border border-white/5 relative min-h-[140px] overflow-y-auto max-h-[180px]">
                      {isGeneratingPath && (
                        <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/80 z-10">
                          <RefreshCw className="w-6 h-6 text-teal-500 animate-spin mb-2" />
                          <span className="text-[10px] font-mono text-teal-400">Synthesizing learning nodes...</span>
                        </div>
                      )}

                      <h5 className="text-[10px] font-mono text-gray-400 mb-2 border-b border-white/5 pb-1 uppercase tracking-wider">
                        Personalized Career Milestone Nodes
                      </h5>

                      <div className="space-y-3 pl-2.5 border-l border-teal-500/20 relative">
                        {generatedNodes.map((node, index) => (
                          <div key={index} className="relative group">
                            <div className="absolute -left-[14.5px] top-1.5 w-2.5 h-2.5 rounded-full bg-teal-400 border border-slate-950 group-hover:bg-blue-400 transition-colors"></div>
                            <div className="text-[11px] leading-relaxed text-gray-200">
                              {node}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Resume Analyzer simulator */}
                    <div className="border-t border-white/5 pt-3">
                      <form onSubmit={handleScoreResume} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <label className="text-xs font-semibold text-gray-300 font-mono">
                            Resume Grader Engine Compliance:
                          </label>
                          {resumeScore !== null && (
                            <span className="text-xs font-mono text-teal-400 font-bold">
                              SCORE: <span className="text-white text-xs bg-teal-950 px-2 py-0.5 rounded border border-teal-500/20">{resumeScore}%</span>
                            </span>
                          )}
                        </div>
                        <div className="flex gap-2">
                          <textarea 
                            value={resumeText}
                            onChange={(e) => setResumeText(e.target.value)}
                            placeholder="Paste resume details to audit... (Include terms like React, Python, MongoDB, Express)"
                            rows={2}
                            className="flex-1 bg-slate-950 border border-white/10 rounded p-2 text-xs text-white focus:outline-none focus:border-teal-500 font-mono resize-none"
                          />
                          <button 
                            type="submit"
                            disabled={isScoringResume || !resumeText.trim()}
                            className="px-3 py-1 bg-blue-600 hover:bg-blue-500 text-white rounded font-semibold text-xs transition-all shrink-0 flex flex-col justify-center items-center gap-1 cursor-pointer disabled:bg-slate-900 disabled:text-gray-500"
                          >
                            <FileText className="w-3.5 h-3.5" />
                            <span>Grade</span>
                          </button>
                        </div>
                        {resumeFeedback.length > 0 && (
                          <div className="bg-slate-950 p-2.5 rounded border border-teal-500/10 space-y-1">
                            {resumeFeedback.map((fb, idx) => (
                              <div key={idx} className={`text-[10px] font-mono ${fb.startsWith('✓') ? 'text-teal-400' : 'text-amber-400'}`}>
                                {fb}
                              </div>
                            ))}
                          </div>
                        )}
                      </form>
                    </div>
                  </div>
                )}

                {/* 2. MULTILINGUAL VOICE & SIGN LANGUAGE TRANSLATOR INTERACTIVE PLAYGROUND */}
                {activeProject.id === "sign-translator" && (
                  <div className="flex-1 flex flex-col gap-4">
                    
                    {/* Simulated hand canvas */}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-3 flex-1 items-stretch">
                      
                      {/* Virtual Camera viewport with hand meshes */}
                      <div className="md:col-span-7 bg-slate-950 border border-white/5 rounded-lg flex flex-col items-center justify-center p-3 relative overflow-hidden min-h-[170px]">
                        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#14b8a6_1px,transparent_1px)] [background-size:16px_16px]"></div>

                        <svg viewBox="0 0 300 300" className="w-full h-32 relative z-10">
                          {landmarksVisible && GESTURE_LANDMARKS[selectedGesture] && (
                            <g>
                              {/* Connector segments */}
                              <polyline points={GESTURE_LANDMARKS[selectedGesture].coordinates.slice(0, 5).map(pt => pt.join(',')).join(' ')} fill="none" stroke="rgba(20, 184, 166, 0.4)" strokeWidth="2.5" />
                              <polyline points={GESTURE_LANDMARKS[selectedGesture].coordinates.slice(5, 9).map(pt => pt.join(',')).join(' ')} fill="none" stroke="rgba(59, 130, 246, 0.4)" strokeWidth="2.5" />
                              <polyline points={GESTURE_LANDMARKS[selectedGesture].coordinates.slice(9, 13).map(pt => pt.join(',')).join(' ')} fill="none" stroke="rgba(139, 92, 246, 0.4)" strokeWidth="2.5" />
                              <polyline points={GESTURE_LANDMARKS[selectedGesture].coordinates.slice(13, 17).map(pt => pt.join(',')).join(' ')} fill="none" stroke="rgba(236, 72, 153, 0.4)" strokeWidth="2.5" />
                              <polyline points={GESTURE_LANDMARKS[selectedGesture].coordinates.slice(17, 21).map(pt => pt.join(',')).join(' ')} fill="none" stroke="rgba(245, 158, 11, 0.4)" strokeWidth="2.5" />

                              {/* Nodes */}
                              {GESTURE_LANDMARKS[selectedGesture].coordinates.map((pt, idx) => (
                                <circle 
                                  key={idx} 
                                  cx={pt[0]} 
                                  cy={pt[1]} 
                                  r="3.5" 
                                  fill={idx === 4 || idx === 8 || idx === 12 || idx === 16 || idx === 20 ? "#f43f5e" : "#14b8a6"} 
                                  className="transition-all duration-300 animate-pulse"
                                />
                              ))}
                            </g>
                          )}
                        </svg>

                        <div className="absolute top-2 left-2 flex items-center gap-1 bg-slate-900/80 px-2 py-0.5 rounded text-[8px] font-mono text-gray-400">
                          <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>
                          <span>WEBCAM EMULATOR ACTIVE</span>
                        </div>

                        <div className="absolute bottom-2 left-2 right-2 flex justify-between items-center text-[10px] font-mono bg-slate-900/80 px-2 py-1 rounded">
                          <span className="text-gray-400">ISL gesture:</span>
                          <span className="text-teal-400 font-bold bg-teal-950 px-1.5 rounded border border-teal-500/20 uppercase">
                            "{translationLanguage}": {GESTURE_LANDMARKS[selectedGesture]?.translation[translationLanguage]}
                          </span>
                        </div>
                      </div>

                      {/* Controls and trigger panel */}
                      <div className="md:col-span-5 flex flex-col justify-between gap-3">
                        <div className="bg-slate-900/40 p-3 rounded-lg border border-white/5 flex-1">
                          <span className="text-[10px] font-mono text-gray-400 block mb-2 uppercase">Dialect Translation Target</span>
                          
                          <select 
                            value={translationLanguage}
                            onChange={(e) => setTranslationLanguage(e.target.value)}
                            className="w-full bg-slate-950 border border-white/10 rounded p-1.5 text-xs text-white focus:outline-none focus:border-teal-500 font-mono mb-3"
                          >
                            <option value="English">English</option>
                            <option value="Hindi">Hindi (हिंदी)</option>
                            <option value="Telugu">Telugu (తెలుగు)</option>
                            <option value="Spanish">Spanish (Español)</option>
                          </select>

                          <span className="text-[10px] font-mono text-gray-400 block mb-1.5 uppercase">Select Finger Position</span>
                          <div className="flex flex-wrap gap-1.5">
                            {["A", "K", "S", "H", "Y"].map((letter) => (
                              <button
                                key={letter}
                                onClick={() => triggerGestureDetection(letter)}
                                className={`w-8 h-8 font-mono font-bold rounded flex items-center justify-center transition-all cursor-pointer ${
                                  selectedGesture === letter
                                    ? "bg-teal-500 text-slate-950 shadow-[0_0_10px_rgba(20,184,166,0.4)] font-extrabold"
                                    : "bg-slate-950 border border-white/10 text-gray-300 hover:border-teal-500/40"
                                }`}
                              >
                                {letter}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Speech Toggle and feedback details */}
                        <div className="flex items-center justify-between bg-slate-900/60 p-2.5 rounded-lg border border-white/5">
                          <label className="flex items-center gap-1.5 text-[9px] font-mono text-gray-300 cursor-pointer select-none">
                            <input 
                              type="checkbox"
                              checked={landmarksVisible}
                              onChange={() => setLandmarksVisible(!landmarksVisible)}
                              className="accent-teal-500"
                            />
                            <span>Show Mesh</span>
                          </label>

                          <button 
                            onClick={() => setSpeechEnabled(!speechEnabled)}
                            className={`p-1.5 rounded transition-all cursor-pointer ${speechEnabled ? "bg-teal-950/40 text-teal-400 border border-teal-500/25" : "bg-slate-950 text-gray-500 border border-transparent"}`}
                            title="Vocal voice synthesizer trigger"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                    </div>

                    {/* Speech & Translation stream */}
                    <div className="bg-slate-950 p-3 rounded-lg border border-white/5">
                      <div className="flex items-center justify-between text-[10px] font-mono text-gray-400 mb-1">
                        <span>MULTILINGUAL REAL-TIME TEXT OUTPUT:</span>
                        <button 
                          onClick={() => setTranslationLog([])}
                          className="text-[9px] hover:text-white"
                        >
                          Reset
                        </button>
                      </div>
                      <div className="bg-slate-900/50 p-2 rounded border border-white/5 flex items-center gap-1.5 font-mono text-xs min-h-[36px] flex-wrap">
                        {translationLog.length > 0 ? (
                          translationLog.map((char, index) => (
                            <span 
                              key={index} 
                              className={`px-1.5 py-0.5 rounded ${
                                index === translationLog.length - 1 
                                  ? "bg-teal-500 text-slate-950 font-extrabold animate-pulse" 
                                  : "bg-slate-950 text-white border border-white/5"
                              }`}
                            >
                              {char}
                            </span>
                          ))
                        ) : (
                          <span className="text-gray-500">Awaiting visual gestural translation data...</span>
                        )}
                      </div>
                    </div>

                  </div>
                )}

                {/* 3. COVID-19 DETECTION SYSTEM INTERACTIVE SANDBOX */}
                {activeProject.id === "covid-detection" && (
                  <div className="flex-1 flex flex-col gap-4">
                    
                    {/* Simulator Selection and Actions Row */}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch">
                      
                      {/* Left Side: X-ray selection / Upload triggers */}
                      <div className="md:col-span-6 bg-slate-900/40 p-3.5 rounded-lg border border-white/5 flex flex-col justify-between">
                        <div>
                          <span className="text-[10px] font-mono text-gray-400 block mb-2 uppercase">Select Clinical Profile Sample</span>
                          <div className="space-y-1.5">
                            {[
                              { type: "covid", label: "Patient X482 (COVID-19 Positive)" },
                              { type: "pneumonia", label: "Patient P109 (Pneumonia Detected)" },
                              { type: "normal", label: "Patient N004 (Healthy Lungs)" }
                            ].map((sample) => (
                              <button
                                key={sample.type}
                                onClick={() => {
                                  setSelectedXrayType(sample.type as any);
                                  setUploadedFileName(null);
                                  handleXrayDiagnosisScan(sample.type as any);
                                }}
                                className={`w-full text-left px-3 py-1.5 text-xs font-mono rounded transition-all border cursor-pointer ${
                                  selectedXrayType === sample.type && !uploadedFileName
                                    ? "bg-teal-950/50 border-teal-500 text-teal-400 font-bold"
                                    : "bg-slate-950 border-white/5 text-gray-400 hover:text-white"
                                }`}
                              >
                                {sample.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Interactive Drag & Drop Upload Simulation */}
                        <div className="mt-4 border border-dashed border-white/10 hover:border-teal-500/40 bg-slate-950 rounded-lg p-3 text-center transition-all">
                          <Upload className="w-5 h-5 text-gray-400 mx-auto mb-1 animate-pulse" />
                          <button 
                            onClick={triggerMockUpload}
                            className="text-[10px] font-mono text-teal-400 hover:underline font-bold block mx-auto cursor-pointer"
                          >
                            Upload Custom X-Ray Image
                          </button>
                          <span className="text-[8px] text-gray-500 block">Supports DICOM, PNG, JPEG formats</span>
                        </div>
                      </div>

                      {/* Right Side: Virtual X-ray Preprocessor Viewport */}
                      <div className="md:col-span-6 bg-slate-950 border border-white/15 rounded-lg flex flex-col items-center justify-center p-3 relative overflow-hidden min-h-[160px]">
                        
                        {isScanningXray && (
                          <div className="absolute inset-0 bg-slate-950/90 flex flex-col items-center justify-center z-20">
                            <Activity className="w-6 h-6 text-teal-400 animate-spin mb-1" />
                            <span className="text-[9px] font-mono text-teal-400 animate-pulse uppercase tracking-wider">Running TensorFlow CNN Scan...</span>
                          </div>
                        )}

                        {/* Fake chest xray grid canvas representing CNN target area */}
                        <div className="w-full h-24 rounded border border-white/5 relative bg-slate-900 flex flex-col justify-center items-center overflow-hidden">
                          {/* Laser scanning visual line */}
                          <div className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-teal-500 via-teal-300 to-teal-500 shadow-[0_0_8px_#14b8a6] animate-scan top-0 z-10"></div>
                          
                          {/* Inner lung visual simulation grid */}
                          <div className="opacity-20 bg-[radial-gradient(#fff_1.2px,transparent_1.2px)] [background-size:12px_12px] absolute inset-0"></div>

                          {/* Preloaded Chest Visual Outline */}
                          <svg viewBox="0 0 100 100" className="w-16 h-16 opacity-30">
                            <path d="M20 30 C 20 10, 45 10, 45 40 C 45 70, 20 80, 20 80 Z" fill="none" stroke="#fff" strokeWidth="2" />
                            <path d="M80 30 C 80 10, 55 10, 55 40 C 55 70, 80 80, 80 80 Z" fill="none" stroke="#fff" strokeWidth="2" />
                            <line x1="50" y1="10" x2="50" y2="90" stroke="#fff" strokeWidth="1" strokeDasharray="2 2" />
                          </svg>

                          {/* Bounding Box Highlights depending on disease state */}
                          {!isScanningXray && selectedXrayType !== "normal" && (
                            <div className="absolute w-8 h-8 border border-red-500 rounded bg-red-500/10 animate-pulse text-[8px] font-mono text-red-400 flex items-center justify-center pointer-events-none" style={{ top: '25%', left: '20%' }}>
                              SEG_01
                            </div>
                          )}

                          {!isScanningXray && selectedXrayType === "pneumonia" && (
                            <div className="absolute w-6 h-6 border border-amber-500 rounded bg-amber-500/10 animate-pulse text-[8px] font-mono text-amber-400 flex items-center justify-center pointer-events-none" style={{ top: '45%', right: '22%' }}>
                              SEG_02
                            </div>
                          )}
                        </div>

                        {/* Verification metadata label */}
                        <div className="w-full flex items-center justify-between text-[9px] font-mono mt-2 bg-slate-900/80 px-2 py-1 rounded">
                          <span className="text-gray-400">File target:</span>
                          <span className="text-teal-400 font-bold">{uploadedFileName || `profile_mesh_${selectedXrayType}.dcm`}</span>
                        </div>
                      </div>

                    </div>

                    {/* Diagnostic CNN soft probabilities output report */}
                    <div className="bg-slate-950 p-3.5 rounded-lg border border-white/5">
                      <div className="flex items-center justify-between text-[10px] font-mono text-gray-400 mb-2 border-b border-white/5 pb-1">
                        <span>RESNET50 CLASSIFICATION REPORT INDEX:</span>
                        <span>CONFIDENCE MARGIN</span>
                      </div>

                      {scanPredictions ? (
                        <div className="space-y-3">
                          
                          {/* Primary Pathology Label and metrics */}
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1.5">
                              {scanPredictions.label === "COVID-19 Positive" && <ShieldAlert className="w-4 h-4 text-red-500 animate-pulse" />}
                              {scanPredictions.label === "Pneumonia" && <ShieldAlert className="w-4 h-4 text-amber-500" />}
                              {scanPredictions.label === "Normal Lungs" && <Heart className="w-4 h-4 text-emerald-500" />}
                              <span className="text-xs font-bold text-white font-mono uppercase tracking-wider">{scanPredictions.label}</span>
                            </div>
                            <div className="flex gap-3 text-[9px] font-mono text-gray-400">
                              <span>Model Precision: {scanPredictions.precision}%</span>
                              <span>Recall: {scanPredictions.recall}%</span>
                            </div>
                          </div>

                          {/* Probabilities gauge list */}
                          <div className="space-y-1.5">
                            {[
                              { label: "COVID-19 Soft Probability", val: scanPredictions.covidProb, barColor: "bg-red-500" },
                              { label: "Pneumonia Soft Probability", val: scanPredictions.pneumoniaProb, barColor: "bg-amber-500" },
                              { label: "Healthy/Normal Lung Structure", val: scanPredictions.normalProb, barColor: "bg-emerald-500" }
                            ].map((prob, idx) => (
                              <div key={idx} className="space-y-0.5">
                                <div className="flex justify-between items-center text-[9px] font-mono text-gray-300">
                                  <span>{prob.label}</span>
                                  <span className="font-bold">{prob.val}%</span>
                                </div>
                                <div className="w-full h-1 bg-slate-900 rounded-full overflow-hidden p-[1px]">
                                  <div className={`h-full rounded-full ${prob.barColor} transition-all duration-500`} style={{ width: `${prob.val}%` }}></div>
                                </div>
                              </div>
                            ))}
                          </div>

                        </div>
                      ) : (
                        <div className="text-center text-xs text-gray-500 py-4">
                          Click profile or select file to execute deep predictive neural diagnosis.
                        </div>
                      )}
                    </div>

                  </div>
                )}

              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
