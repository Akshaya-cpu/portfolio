import React, { useState, useEffect } from "react";
import { 
  PORTFOLIO_OWNER, 
  SKILL_CATEGORIES, 
  EXPERIENCE, 
  ACHIEVEMENTS 
} from "./data";
import SpaceBackground from "./components/SpaceBackground";
import InteractiveGlobe from "./components/InteractiveGlobe";
import ProjectShowcase from "./components/ProjectShowcase";
import ResumeGenerator from "./components/ResumeGenerator";
import AIAssistant from "./components/AIAssistant";
import { 
  Terminal, 
  Cpu, 
  Code2, 
  Server, 
  Zap, 
  Eye, 
  Sparkles, 
  Mail, 
  MapPin, 
  Download, 
  Github, 
  Linkedin, 
  CheckCircle2, 
  ChevronRight, 
  MessageSquare, 
  BookOpen, 
  TrendingUp, 
  Database,
  ArrowUpRight,
  Menu,
  X,
  Award,
  Phone
} from "lucide-react";

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [typedText, setTypedText] = useState("");
  const [taglineIndex, setTaglineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Typing speed adjustments
  const typingSpeed = isDeleting ? 40 : 100;
  const wordDelay = 1500;

  // Typing effect loop
  useEffect(() => {
    const currentTagline = PORTFOLIO_OWNER.taglines[taglineIndex];

    const timer = setTimeout(() => {
      if (!isDeleting) {
        // Typing letters
        setTypedText(currentTagline.slice(0, charIndex + 1));
        setCharIndex((prev) => prev + 1);

        if (charIndex + 1 === currentTagline.length) {
          // Finished typing, wait before deleting
          setTimeout(() => setIsDeleting(true), wordDelay);
        }
      } else {
        // Deleting letters
        setTypedText(currentTagline.slice(0, charIndex - 1));
        setCharIndex((prev) => prev - 1);

        if (charIndex - 1 === 0) {
          setIsDeleting(false);
          setTaglineIndex((prev) => (prev + 1) % PORTFOLIO_OWNER.taglines.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, taglineIndex]);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "resume", label: "Resume" },
    { id: "contact", label: "Contact" }
  ];

  return (
    <div className="relative min-h-screen bg-slate-950 text-gray-100 cyber-grid" id="main-portfolio-stage">
      {/* Immersive interactive starry particle system background */}
      <SpaceBackground />

      {/* Primary Header/Navigation bar */}
      <header className="sticky top-0 z-40 w-full glass-panel border-b border-white/5 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Logo Brand Title */}
          <a href="#home" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-teal-500 to-blue-600 flex items-center justify-center text-slate-950 font-bold font-display group-hover:scale-105 transition-all shadow-[0_0_15px_rgba(20,184,166,0.35)]">
              AS
            </div>
            <div>
              <span className="text-sm font-bold font-display tracking-tight text-white block">
                {PORTFOLIO_OWNER.name}
              </span>
              <span className="text-[10px] font-mono text-teal-400 block -mt-1 uppercase font-semibold">
                CSE SPECIALIST
              </span>
            </div>
          </a>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center gap-1.5 font-mono">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setActiveSection(item.id)}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                    isActive
                      ? "bg-teal-500/10 text-teal-400 border border-teal-500/25 shadow-[0_0_10px_rgba(20,184,166,0.1)]"
                      : "text-gray-400 hover:text-white hover:bg-white/5 border border-transparent"
                  }`}
                  id={`nav-link-${item.id}`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Quick Action Contact Button */}
          <div className="hidden md:flex items-center gap-3">
            <a 
              href="#contact"
              className="px-4 py-2 rounded-lg text-xs font-mono font-bold text-slate-950 bg-teal-500 hover:bg-teal-400 transition-all shadow-[0_4px_15px_rgba(20,184,166,0.25)]"
            >
              HIRE ME
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg bg-slate-900 border border-white/10 text-gray-300 hover:text-white"
            id="mobile-nav-toggle"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden glass-panel-heavy border-b border-white/10 px-4 py-4 space-y-2 animate-fade-in">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => {
                  setActiveSection(item.id);
                  setMobileMenuOpen(false);
                }}
                className="block px-3 py-2 text-sm font-mono text-gray-300 hover:text-white hover:bg-white/5 rounded-lg"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-2">
              <a 
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full text-center py-2.5 rounded-lg text-xs font-mono font-bold text-slate-950 bg-teal-500 hover:bg-teal-400"
              >
                HIRE ME
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Main Content Layout container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-24 relative z-10">
        
        {/* =======================================================
            SECTION 1: HERO & TYPING EFFECT & 3D LAYOUT ILLUSTRATION
            ======================================================= */}
        <section className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center min-h-[70vh]" id="home">
          
          {/* Hero text branding */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-teal-950/40 border border-teal-500/25 rounded-full w-fit">
              <Sparkles className="w-3.5 h-3.5 text-teal-400 animate-spin" style={{ animationDuration: "3s" }} />
              <span className="text-[10px] sm:text-xs font-mono font-bold tracking-wider text-teal-400 uppercase">
                Ready to Join Top Engineering Teams
              </span>
            </div>

            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-display text-white tracking-tight leading-tight">
                Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-emerald-400 to-blue-500">{PORTFOLIO_OWNER.name}</span>
              </h1>

              {/* Typed dynamic loop role subtitle */}
              <div className="h-8 flex items-center font-mono text-base sm:text-lg lg:text-xl text-teal-400">
                <span>&gt;&nbsp;</span>
                <span className="font-bold text-white border-r-2 border-teal-400 pr-1 animate-pulse">
                  {typedText}
                </span>
              </div>
            </div>

            <p className="text-gray-300 text-sm sm:text-base leading-relaxed max-w-xl">
              {PORTFOLIO_OWNER.bio}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 pt-2">
              <a 
                href="#contact" 
                className="px-6 py-3 rounded-xl text-xs sm:text-sm font-mono font-bold text-slate-950 bg-gradient-to-r from-teal-400 to-emerald-500 hover:from-teal-300 hover:to-emerald-400 transition-all shadow-[0_4px_20px_rgba(20,184,166,0.3)] hover:-translate-y-0.5"
              >
                Let's Connect
              </a>
              <a 
                href="#resume" 
                className="px-6 py-3 rounded-xl text-xs sm:text-sm font-mono font-bold text-white bg-slate-900 border border-white/10 hover:border-teal-500/40 hover:text-teal-400 transition-all flex items-center gap-2 hover:-translate-y-0.5"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Verification/Availability Badges */}
            <div className="flex flex-wrap gap-2.5 pt-2">
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/20 text-[11px] font-semibold text-teal-400">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Immediate Joiner</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-[11px] font-semibold text-blue-400">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Open to Full-Time Opportunities</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-[11px] font-semibold text-purple-400">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Hyderabad, India</span>
              </div>
            </div>

            {/* Micro Coordinates indicator */}
            <div className="flex items-center gap-6 pt-6 border-t border-white/5 font-mono text-xs text-gray-400">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-teal-400" />
                <span>{PORTFOLIO_OWNER.location}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Mail className="w-4 h-4 text-teal-400" />
                <a href={`mailto:${PORTFOLIO_OWNER.email}`} className="hover:text-white underline">{PORTFOLIO_OWNER.email}</a>
              </div>
            </div>
          </div>

          {/* 3D Neural Net Concept Graphic Illustration (Right column) */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <div className="relative w-full max-w-[340px] aspect-square rounded-2xl bg-gradient-to-tr from-slate-900 to-slate-950 border border-white/10 shadow-2xl p-6 flex flex-col justify-between items-stretch overflow-hidden group">
              {/* Spinning background outline circles */}
              <div className="absolute inset-4 rounded-full border border-teal-500/5 animate-spin-slow"></div>
              <div className="absolute inset-10 rounded-full border border-blue-500/5 animate-spin" style={{ animationDirection: "reverse", animationDuration: "12s" }}></div>
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(20,184,166,0.1)_0%,transparent_70%)]"></div>

              {/* Animated Floating Node Canvas Network Grid (Mock 3D Layer) */}
              <div className="flex-1 relative flex items-center justify-center">
                {/* SVG Vector Matrix layout representing Convolutional Layer parameters */}
                <svg viewBox="0 0 200 200" className="w-44 h-44 filter drop-shadow-[0_0_12px_rgba(20,184,166,0.3)] animate-float">
                  
                  {/* Outer circle perimeter */}
                  <circle cx="100" cy="100" r="80" fill="none" stroke="rgba(20, 184, 166, 0.1)" strokeWidth="1" strokeDasharray="3 3" />
                  <circle cx="100" cy="100" r="50" fill="none" stroke="rgba(59, 130, 246, 0.1)" strokeWidth="1" />

                  {/* Fully interconnected custom graph vector points */}
                  {/* Point coordinates: P1(100, 30), P2(160, 75), P3(140, 140), P4(60, 140), P5(40, 75) */}
                  <g opacity="0.6">
                    <line x1="100" y1="30" x2="160" y2="75" stroke="rgba(20, 184, 166, 0.25)" strokeWidth="0.75" />
                    <line x1="100" y1="30" x2="140" y2="140" stroke="rgba(20, 184, 166, 0.15)" strokeWidth="0.75" />
                    <line x1="100" y1="30" x2="60" y2="140" stroke="rgba(20, 184, 166, 0.15)" strokeWidth="0.75" />
                    <line x1="100" y1="30" x2="40" y2="75" stroke="rgba(20, 184, 166, 0.25)" strokeWidth="0.75" />

                    <line x1="160" y1="75" x2="140" y2="140" stroke="rgba(20, 184, 166, 0.25)" strokeWidth="0.75" />
                    <line x1="160" y1="75" x2="60" y2="140" stroke="rgba(20, 184, 166, 0.15)" strokeWidth="0.75" />
                    <line x1="160" y1="75" x2="40" y2="75" stroke="rgba(20, 184, 166, 0.15)" strokeWidth="0.75" />

                    <line x1="140" y1="140" x2="60" y2="140" stroke="rgba(20, 184, 166, 0.25)" strokeWidth="0.75" />
                    <line x1="140" y1="140" x2="40" y2="75" stroke="rgba(20, 184, 166, 0.15)" strokeWidth="0.75" />

                    <line x1="60" y1="140" x2="40" y2="75" stroke="rgba(20, 184, 166, 0.25)" strokeWidth="0.75" />
                  </g>

                  {/* Pulsing Central Target Node Core representing ML engine */}
                  <circle cx="100" cy="100" r="14" fill="rgba(20, 184, 166, 0.15)" stroke="#14b8a6" strokeWidth="1.5" className="animate-pulse" />
                  <circle cx="100" cy="100" r="6" fill="#14b8a6" />

                  {/* Node points styled as glass dots */}
                  <circle cx="100" cy="30" r="4.5" fill="#3b82f6" />
                  <circle cx="160" cy="75" r="4.5" fill="#10b981" />
                  <circle cx="140" cy="140" r="4.5" fill="#a855f7" />
                  <circle cx="60" cy="140" r="4.5" fill="#f43f5e" />
                  <circle cx="40" cy="75" r="4.5" fill="#f59e0b" />
                </svg>

                {/* Floating telemetry metrics overlays */}
                <div className="absolute top-1 right-2 bg-slate-900/90 border border-teal-500/30 rounded px-2 py-1 font-mono text-[9px] text-teal-400 shadow-lg select-none">
                  CNN_VAL_ACC: 95.8%
                </div>
                <div className="absolute bottom-2 left-1 bg-slate-900/90 border border-white/10 rounded px-2 py-1 font-mono text-[9px] text-gray-300 shadow-lg select-none">
                  FPS: 120.4ms
                </div>
              </div>

              {/* Developer branding tag overlay */}
              <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between font-mono text-[10px] text-gray-400">
                <div className="flex items-center gap-1">
                  <Terminal className="w-3.5 h-3.5 text-teal-400" />
                  <span>MODEL_MATRIX: ONLINE</span>
                </div>
                <span className="text-teal-400">v3.5_ENGINE</span>
              </div>
            </div>
          </div>

        </section>

        {/* =======================================================
            ACHIEVEMENT TELEMETRY COUNTER ROW
            ======================================================= */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4" id="achievements-section">
          {ACHIEVEMENTS.map((ach) => (
            <div 
              key={ach.id} 
              className="p-5 rounded-xl glass-panel border border-white/5 flex flex-col justify-between hover:border-teal-500/25 transition-all text-center lg:text-left"
            >
              <span className="text-2xl sm:text-3xl font-extrabold font-display text-white tracking-tight">
                {ach.value}
              </span>
              <div className="mt-1">
                <div className="text-xs font-semibold text-gray-200">{ach.title}</div>
                <div className="text-[10px] font-mono text-gray-400 mt-0.5 uppercase">{ach.subtitle}</div>
              </div>
            </div>
          ))}
        </section>

        {/* =======================================================
            SECTION 2: ABOUT ME & THE INTEGRATED GEOSPATIAL GLOBE
            ======================================================= */}
        <section className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center" id="about">
          
          {/* Animated 3D spinning location globe (Hyderabad, India) */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <InteractiveGlobe />
          </div>

          {/* Personal Bio Description (Left Column on desktop) */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-5">
            <div className="flex items-center gap-2">
              <span className="w-6 h-0.5 bg-teal-500"></span>
              <h2 className="text-xs font-mono font-bold text-teal-400 uppercase tracking-widest">ABOUT AKSHAYA</h2>
            </div>

            <h3 className="text-2xl sm:text-3xl font-bold font-display text-white tracking-tight">
              B.Tech Graduate in Computer Science Engineering (Artificial Intelligence & Machine Learning)
            </h3>

            <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
              I am Sunkara Kasturi Akshaya, a B.Tech graduate in Computer Science Engineering specializing in Artificial Intelligence & Machine Learning from Sphoorthy Engineering College.
            </p>

            <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
              I enjoy building intelligent software, modern web applications, and AI-powered solutions that solve real-world problems.
            </p>

            <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
              My interests include Full Stack Development, Artificial Intelligence, Machine Learning, Computer Vision, Python Development, and modern web technologies.
            </p>

            <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
              I am currently looking for Software Developer, Python Developer, Full Stack Developer, and AI/ML Engineer opportunities where I can contribute while continuously improving my technical skills.
            </p>

            {/* Structured attributes metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3">
              <div className="flex gap-2 items-start text-xs text-gray-300 bg-slate-900/60 p-3 rounded-lg border border-white/5">
                <CheckCircle2 className="w-4.5 h-4.5 text-teal-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white">AI & Machine Learning</strong>
                  <p className="text-[11px] text-gray-400 mt-0.5">Experienced extracting gesture coordinates using MediaPipe and training TensorFlow CNN models.</p>
                </div>
              </div>
              <div className="flex gap-2 items-start text-xs text-gray-300 bg-slate-900/60 p-3 rounded-lg border border-white/5">
                <CheckCircle2 className="w-4.5 h-4.5 text-teal-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white">Full Stack Web Developer</strong>
                  <p className="text-[11px] text-gray-400 mt-0.5">Skilled in building responsive web UIs in React and scalable backend services with Express.js/MongoDB.</p>
                </div>
              </div>
            </div>
          </div>

        </section>

        {/* =======================================================
            SECTION 3: SKILLS PORTAL (GLOW CARDS WITH HOVER EFFECTS)
            ======================================================= */}
        <section className="scroll-mt-24 space-y-6" id="skills">
          <div className="flex items-center justify-between pb-3 border-b border-white/5">
            <div className="flex items-center gap-2">
              <span className="w-6 h-0.5 bg-teal-500"></span>
              <h2 className="text-xs font-mono font-bold text-teal-400 uppercase tracking-widest">SKILLS CLUSTER</h2>
            </div>
            <span className="text-xs font-mono text-gray-400">NO STATIC BARS</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SKILL_CATEGORIES.map((cat, catIdx) => (
              <div 
                key={catIdx} 
                className="p-5 rounded-2xl glass-panel border border-white/10 flex flex-col justify-between hover:border-teal-500/20 transition-all relative overflow-hidden group"
              >
                {/* Visual Accent */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/5 rounded-full filter blur-xl pointer-events-none group-hover:bg-teal-500/10 transition-all"></div>

                <div>
                  <h3 className="text-base font-semibold font-display text-white border-b border-white/5 pb-2 mb-4 tracking-tight uppercase">
                    {cat.title}
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {cat.skills.map((sk) => (
                      <div 
                        key={sk.name} 
                        className="flex items-center gap-2 bg-slate-900/60 hover:bg-slate-900 border border-white/5 hover:border-teal-500/30 p-2.5 rounded-xl transition-all shadow-sm hover:shadow-[0_0_15px_rgba(20,184,166,0.15)] group/chip"
                      >
                        {sk.icon === "terminal" && <Terminal className="w-4 h-4 text-blue-400 shrink-0" />}
                        {sk.icon === "cpu" && <Cpu className="w-4 h-4 text-orange-400 shrink-0" />}
                        {sk.icon === "eye" && <Eye className="w-4 h-4 text-emerald-400 shrink-0" />}
                        {sk.icon === "sparkles" && <Sparkles className="w-4 h-4 text-purple-400 shrink-0" />}
                        {sk.icon === "layers" && <Code2 className="w-4 h-4 text-cyan-400 shrink-0" />}
                        {sk.icon === "server" && <Server className="w-4 h-4 text-green-400 shrink-0" />}
                        {sk.icon === "database" && <Database className="w-4 h-4 text-amber-400 shrink-0" />}
                        {sk.icon === "palette" && <Zap className="w-4 h-4 text-rose-400 shrink-0" />}
                        {sk.icon === "github" && <Github className="w-4 h-4 text-gray-400 shrink-0" />}
                        {sk.icon === "code-2" && <Code2 className="w-4 h-4 text-yellow-400 shrink-0" />}
                        {sk.icon === "git-merge" && <Code2 className="w-4 h-4 text-red-400 shrink-0" />}
                        {sk.icon === "zap" && <Zap className="w-4 h-4 text-teal-400 shrink-0" />}
                        <span className="text-gray-200 font-mono text-xs font-semibold group-hover/chip:text-white transition-colors">{sk.name}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-white/5 text-[10px] font-mono text-gray-500 uppercase tracking-widest text-right">
                  System Cluster Node
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* =======================================================
            SECTION 4: MODERN VERTICAL TIMELINE OF EXPERIENCE
            ======================================================= */}
        <section className="scroll-mt-24 space-y-6" id="experience">
          <div className="flex items-center gap-2 pb-3 border-b border-white/5">
            <span className="w-6 h-0.5 bg-teal-500"></span>
            <h2 className="text-xs font-mono font-bold text-teal-400 uppercase tracking-widest">WORK HISTORY TIMELINE</h2>
          </div>

          <div className="relative pl-6 border-l border-white/10 space-y-12 max-w-4xl mx-auto">
            {/* Timeline Milestones */}
            {EXPERIENCE.map((item) => (
              <div key={item.id} className="relative group">
                
                {/* Milestone Node Badge */}
                <div className="absolute -left-[32px] top-1.5 w-4 h-4 rounded-full bg-slate-950 border border-teal-500 group-hover:border-blue-500 flex items-center justify-center transition-all">
                  <div className="w-1.5 h-1.5 rounded-full bg-teal-400 group-hover:bg-blue-400 transition-all animate-ping"></div>
                </div>

                <div className="space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                    <h3 className="text-lg font-bold font-display text-white group-hover:text-teal-400 transition-all tracking-tight">
                      {item.role}
                    </h3>
                    <span className="px-3 py-1 font-mono text-xs font-semibold rounded-full bg-teal-950/40 text-teal-400 border border-teal-500/20 w-fit">
                      {item.period}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 font-mono text-xs text-gray-400">
                    <span className="font-bold text-gray-300">{item.company}</span>
                    <span>•</span>
                    <span>{item.location}</span>
                  </div>

                  <ul className="list-disc pl-4 space-y-1.5 text-xs text-gray-300 leading-relaxed pt-1.5">
                    {item.description.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>

                  {/* Skills learned labels */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {item.skillsLearned.map((sk) => (
                      <span 
                        key={sk} 
                        className="px-2 py-0.5 text-[10px] font-mono rounded bg-slate-900 border border-white/5 text-gray-400"
                      >
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Achievements Sub-Section */}
          <div className="mt-12 pt-8 border-t border-white/5 max-w-4xl mx-auto space-y-4">
            <h3 className="text-xs font-mono font-bold text-teal-400 uppercase tracking-wider">Internship Achievements</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex gap-2.5 items-start text-xs text-gray-300 bg-slate-900/40 p-3.5 rounded-xl border border-white/5 hover:border-teal-500/20 transition-all">
                <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block mb-0.5">Built multiple responsive websites</strong>
                  <span className="text-[11px] text-gray-400">Created robust and dynamic web solutions using React and modern CSS framework methodologies.</span>
                </div>
              </div>
              <div className="flex gap-2.5 items-start text-xs text-gray-300 bg-slate-900/40 p-3.5 rounded-xl border border-white/5 hover:border-teal-500/20 transition-all">
                <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block mb-0.5">Developed AI-based applications</strong>
                  <span className="text-[11px] text-gray-400">Designed translation classifiers, computer vision interfaces, and smart recommendation pipelines.</span>
                </div>
              </div>
              <div className="flex gap-2.5 items-start text-xs text-gray-300 bg-slate-900/40 p-3.5 rounded-xl border border-white/5 hover:border-teal-500/20 transition-all">
                <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block mb-0.5">Worked on frontend and backend integration</strong>
                  <span className="text-[11px] text-gray-400">Successfully connected frontend React applications with scalable backend API controllers.</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =======================================================
            SECTION 5: PROJECTS PORTAL & INTERACTIVE PLAYGROUNDS
            ======================================================= */}
          <section className="scroll-mt-24 space-y-6" id="projects">
            <div className="flex items-center gap-2 pb-3 border-b border-white/5">
              <span className="w-6 h-0.5 bg-teal-500"></span>
              <h2 className="text-xs font-mono font-bold text-teal-400 uppercase tracking-widest">IMMERSIVE PROJECTS CONSOLE</h2>
            </div>

            <ProjectShowcase />
          </section>

        {/* =======================================================
            SECTION 5B: EDUCATION TIMELINE
            ======================================================= */}
        <section className="scroll-mt-24 space-y-6" id="education">
          <div className="flex items-center gap-2 pb-3 border-b border-white/5">
            <span className="w-6 h-0.5 bg-teal-500"></span>
            <h2 className="text-xs font-mono font-bold text-teal-400 uppercase tracking-widest">ACADEMIC JOURNEY</h2>
          </div>

          <div className="max-w-4xl mx-auto bg-slate-900/40 border border-white/10 rounded-2xl p-6 md:p-8 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/5 rounded-full filter blur-xl pointer-events-none group-hover:bg-teal-500/10 transition-all"></div>
            
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-4 mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 shrink-0">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white tracking-tight">B.Tech in Computer Science Engineering</h3>
                  <p className="text-xs text-teal-400 font-mono">Specialization in Artificial Intelligence & Machine Learning</p>
                </div>
              </div>
              <span className="px-3 py-1 font-mono text-xs font-semibold rounded-full bg-teal-950/40 text-teal-400 border border-teal-500/20 w-fit">
                2022 – 2026
              </span>
            </div>

            <div className="space-y-3.5">
              <div className="flex items-center gap-2 text-xs text-gray-300 font-mono">
                <span className="font-bold text-gray-200">Sphoorthy Engineering College</span>
                <span>•</span>
                <span>Hyderabad, Telangana, India</span>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-3.5 rounded-xl bg-slate-950 border border-white/5 flex flex-col justify-between">
                  <span className="text-[10px] font-mono text-gray-500 uppercase">Academic Index</span>
                  <span className="text-2xl font-extrabold font-display text-white mt-1">75%</span>
                  <p className="text-[10px] text-gray-400 mt-0.5">Overall cumulative aggregate score across semesters.</p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-950 border border-white/5 flex flex-col justify-between">
                  <span className="text-[10px] font-mono text-gray-500 uppercase">Focus Areas</span>
                  <span className="text-xs font-semibold text-white mt-1">AI, ML, Deep Learning, Python & Web Dev</span>
                  <p className="text-[10px] text-gray-400 mt-1">Strong foundation in data science pipelines and modern stacks.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =======================================================
            SECTION 5C: CERTIFICATIONS
            ======================================================= */}
        <section className="scroll-mt-24 space-y-6" id="certifications">
          <div className="flex items-center gap-2 pb-3 border-b border-white/5">
            <span className="w-6 h-0.5 bg-teal-500"></span>
            <h2 className="text-xs font-mono font-bold text-teal-400 uppercase tracking-widest">CREDENTIALS & CREDITS</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Python Full Stack Development",
                provider: "Credencer Technologies",
                desc: "Comprehensive certification covering Python programming, frontend engineering, database architectures, and systems integration."
              },
              {
                title: "Data Analytics",
                provider: "Voltas Wave",
                desc: "Focused on statistical computation, data cleaning, diagnostic analytics, visual modeling, and pattern analysis."
              },
              {
                title: "Software Testing",
                provider: "Infosys Springboard",
                desc: "Certified in complete Test Engineer track, including verification, automation paradigms, and quality assurance."
              }
            ].map((cert, index) => (
              <div 
                key={index}
                className="p-5 rounded-2xl bg-slate-950 border border-white/10 hover:border-teal-500/30 transition-all relative overflow-hidden group flex flex-col justify-between hover:shadow-[0_0_15px_rgba(20,184,166,0.1)]"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-teal-500/[0.02] rounded-full filter blur-lg group-hover:bg-teal-500/[0.05] transition-all"></div>
                
                <div className="space-y-3">
                  <div className="w-9 h-9 rounded-lg bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white group-hover:text-teal-400 transition-colors leading-snug">{cert.title}</h4>
                    <p className="text-[11px] font-mono text-gray-400 mt-0.5">{cert.provider}</p>
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed">{cert.desc}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/5 flex justify-between items-center text-[10px] font-mono text-gray-500">
                  <span>STATUS: VERIFIED</span>
                  <span className="text-teal-500/80 font-bold">CREDENTIAL VERIFIED</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* =======================================================
            SECTION 5D: CURRENTLY LEARNING
            ======================================================= */}
        <section className="scroll-mt-24 space-y-6" id="currently-learning">
          <div className="flex items-center gap-2 pb-3 border-b border-white/5">
            <span className="w-6 h-0.5 bg-teal-500"></span>
            <h2 className="text-xs font-mono font-bold text-teal-400 uppercase tracking-widest">CURRENTLY ACCELERATING</h2>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/40 border border-white/10 max-w-4xl mx-auto relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full filter blur-xl pointer-events-none group-hover:bg-blue-500/10 transition-all"></div>

            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-teal-400 shrink-0" />
                <span className="text-xs font-mono font-bold text-gray-300">UPGRADE VECTOR PIPELINES</span>
              </div>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                To bridge complex production-grade workflows, I am actively expanding my capabilities across enterprise technologies, high-performance web systems, and design patterns:
              </p>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                {[
                  { name: "Docker", desc: "Containerized Microservices" },
                  { name: "AWS", desc: "Cloud Systems & Compute" },
                  { name: "CI/CD", desc: "Automated Deployment" },
                  { name: "Advanced React", desc: "High-Performance State" },
                  { name: "System Design", desc: "Distributed Architectures" },
                  { name: "Data Structures & Algos", desc: "Optimal Computation" }
                ].map((item, index) => (
                  <div key={index} className="p-3 rounded-xl bg-slate-950 border border-white/5 hover:border-blue-500/20 hover:shadow-[0_0_10px_rgba(59,130,246,0.1)] transition-all">
                    <span className="text-xs font-bold text-white block">{item.name}</span>
                    <span className="text-[10px] font-mono text-gray-400 block mt-0.5">{item.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =======================================================
            SECTION 7: INTERACTIVE RESUME BUILDER & AUDITOR
            ======================================================= */}
        <section className="scroll-mt-24 space-y-6" id="resume">
          <div className="flex items-center gap-2 pb-3 border-b border-white/5">
            <span className="w-6 h-0.5 bg-teal-500"></span>
            <h2 className="text-xs font-mono font-bold text-teal-400 uppercase tracking-widest">INTERACTIVE CURRICULUM VITAE</h2>
          </div>

          <ResumeGenerator />
        </section>

        {/* =======================================================
            SECTION 8: LET'S CONNECT & DIRECT CONTACT DETAILS
            ======================================================= */}
        <section className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch" id="contact">
          
          {/* Left Column (Heading, Description, CTA Buttons, Small Note) */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-center">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-6 h-0.5 bg-teal-500"></span>
                <h2 className="text-xs font-mono font-bold text-teal-400 uppercase tracking-widest">CONNECT WITH ME</h2>
              </div>

              <h3 className="text-3xl sm:text-4xl font-bold font-display text-white tracking-tight">
                Let's Connect
              </h3>

              <p className="text-sm text-gray-300 leading-relaxed">
                I'm actively seeking Full Stack Developer, Python Developer, Software Developer, and AI/ML opportunities. If you'd like to discuss an opportunity, collaborate on a project, or simply connect, feel free to reach out. I usually respond within 24 hours.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a 
                href={`mailto:${PORTFOLIO_OWNER.email}`}
                className="px-6 py-3.5 bg-gradient-to-r from-teal-400 to-emerald-500 hover:from-teal-300 hover:to-emerald-400 transition-all font-mono font-bold text-slate-950 rounded-xl shadow-[0_4px_20px_rgba(20,184,166,0.3)] hover:-translate-y-0.5 flex items-center justify-center gap-2 text-xs sm:text-sm cursor-pointer"
              >
                <Mail className="w-4 h-4" />
                <span>Email Me</span>
              </a>
              <a 
                href={PORTFOLIO_OWNER.linkedin}
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3.5 bg-slate-900/60 hover:bg-slate-900 border border-white/10 hover:border-teal-500/30 transition-all font-mono font-bold text-white rounded-xl flex items-center justify-center gap-2 text-xs sm:text-sm cursor-pointer hover:-translate-y-0.5"
              >
                <Linkedin className="w-4 h-4 text-teal-400" />
                <span>View LinkedIn</span>
              </a>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/20 border border-white/5 font-mono text-xs text-gray-400 leading-relaxed italic">
              Prefer email? Click the 'Email Me' button or send your message directly to my email. I look forward to hearing from you.
            </div>
          </div>

          {/* Right Column (5 Premium Glassmorphism Contact Cards) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Email Card (Full Width on SM+) */}
            <div className="sm:col-span-2 p-5 rounded-2xl bg-slate-900/40 hover:bg-slate-900/80 border border-white/10 hover:border-teal-500/30 transition-all shadow-sm hover:shadow-[0_0_20px_rgba(20,184,166,0.15)] group flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 shrink-0 group-hover:scale-110 transition-transform">
                <Mail className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest font-bold block">Email</span>
                <a 
                  href={`mailto:${PORTFOLIO_OWNER.email}`}
                  className="text-xs sm:text-sm font-bold text-white hover:text-teal-400 transition-colors underline decoration-white/10 hover:decoration-teal-400/30 flex items-center gap-1 font-mono"
                >
                  <span>{PORTFOLIO_OWNER.email}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-gray-500 group-hover:text-teal-400 transition-all" />
                </a>
              </div>
            </div>

            {/* Phone Card */}
            <div className="p-5 rounded-2xl bg-slate-900/40 hover:bg-slate-900/80 border border-white/10 hover:border-teal-500/30 transition-all shadow-sm hover:shadow-[0_0_20px_rgba(20,184,166,0.15)] group flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 shrink-0 group-hover:scale-110 transition-transform">
                <Phone className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest font-bold block">Phone</span>
                <a 
                  href={`tel:${PORTFOLIO_OWNER.phone}`}
                  className="text-xs sm:text-sm font-bold text-white hover:text-teal-400 transition-colors underline decoration-white/10 hover:decoration-teal-400/30 flex items-center gap-1 font-mono"
                >
                  <span>{PORTFOLIO_OWNER.phone}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-gray-500 group-hover:text-teal-400 transition-all" />
                </a>
              </div>
            </div>

            {/* Location Card */}
            <div className="p-5 rounded-2xl bg-slate-900/40 hover:bg-slate-900/80 border border-white/10 hover:border-teal-500/30 transition-all shadow-sm hover:shadow-[0_0_20px_rgba(20,184,166,0.15)] group flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 shrink-0 group-hover:scale-110 transition-transform">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest font-bold block">Location</span>
                <span className="text-xs sm:text-sm font-bold text-white block mt-0.5">{PORTFOLIO_OWNER.location}</span>
              </div>
            </div>

            {/* LinkedIn Card */}
            <div className="p-5 rounded-2xl bg-slate-900/40 hover:bg-slate-900/80 border border-white/10 hover:border-teal-500/30 transition-all shadow-sm hover:shadow-[0_0_20px_rgba(20,184,166,0.15)] group flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 shrink-0 group-hover:scale-110 transition-transform">
                <Linkedin className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest font-bold block">LinkedIn</span>
                <a 
                  href={PORTFOLIO_OWNER.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs sm:text-sm font-bold text-white hover:text-teal-400 transition-colors underline decoration-white/10 hover:decoration-teal-400/30 flex items-center gap-1 font-mono break-all"
                >
                  <span>linkedin.com/in/sunkarakasturiakshaya</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-gray-500 group-hover:text-teal-400 transition-all shrink-0" />
                </a>
              </div>
            </div>

            {/* GitHub Card */}
            <div className="p-5 rounded-2xl bg-slate-900/40 hover:bg-slate-900/80 border border-white/10 hover:border-teal-500/30 transition-all shadow-sm hover:shadow-[0_0_20px_rgba(20,184,166,0.15)] group flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 shrink-0 group-hover:scale-110 transition-transform">
                <Github className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest font-bold block">GitHub</span>
                <a 
                  href={PORTFOLIO_OWNER.github}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs sm:text-sm font-bold text-white hover:text-teal-400 transition-colors underline decoration-white/10 hover:decoration-teal-400/30 flex items-center gap-1 font-mono break-all"
                >
                  <span>github.com/Akshaya-cpu</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-gray-500 group-hover:text-teal-400 transition-all shrink-0" />
                </a>
              </div>
            </div>

          </div>
        </section>

      </main>

      {/* Footer Section */}
      <footer className="w-full bg-slate-950/80 py-8 border-t border-white/5 font-mono text-xs text-gray-400 mt-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <span className="text-white font-bold">&copy; 2026 {PORTFOLIO_OWNER.name}.</span> All rights reserved.
          </div>
          <div className="text-center sm:text-right text-[11px] text-gray-500 font-semibold tracking-wide">
            Made with React • Tailwind CSS • Framer Motion • Gemini AI
          </div>
        </div>
      </footer>

      {/* Floating AI Assistant Agent representing Akshaya */}
      <AIAssistant />

    </div>
  );
}
