import React, { useState, useEffect, useRef, KeyboardEvent } from "react";
import { ChatMessage } from "../types";
import { Send, X, Bot, User, RefreshCw } from "lucide-react";

const SUGGESTED_PROMPTS = [
  "Who is Sunkara Kasturi Akshaya?",
  "What technologies do you know?",
  "Tell me about CareerPath AI.",
  "Explain your Sign Language Translator.",
  "How can I contact you?",
  "Where can I download your resume?",
  "Show me your projects."
];

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [hasNewMessage, setHasNewMessage] = useState(true);
  const messageEndRef = useRef<HTMLDivElement>(null);

  // Initialize with a warm greeting on first load
  useEffect(() => {
    setMessages([
      {
        id: "greet",
        sender: "assistant",
        text: "👋 Hi! I'm Akshaya's specialized AI Assistant representing her. Ask me anything about her development stack, projects, B.Tech education at Sphoorthy Engineering College, internship at Credencer Technologies, or how to set up an interview!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedPrompts: SUGGESTED_PROMPTS.slice(0, 4)
      }
    ]);
  }, []);

  // Scroll to bottom whenever messages change
  useEffect(() => {
    messageEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setIsTyping(true);
    setHasNewMessage(false);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          history: messages.slice(-6).map((m) => ({ sender: m.sender, text: m.text }))
        })
      });

      if (!response.ok) {
        throw new Error("Chat endpoint returned an error");
      }

      const data = await response.json();
      
      const followUps = SUGGESTED_PROMPTS
        .filter((p) => !textToSend.toLowerCase().includes(p.toLowerCase().slice(0, 10)))
        .slice(0, 3);

      const assistantMsg: ChatMessage = {
        id: `ast-${Date.now()}`,
        sender: "assistant",
        text: data.text || "I processed that request, but was unable to formulate a response. Is there anything else about Akshaya's background or project stack you would like to know?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedPrompts: followUps
      };

      setMessages((prev) => [...prev, assistantMsg]);

    } catch (error) {
      console.warn("Backend chat failed or key missing. Falling back to high-quality local response.", error);
      
      // Intelligent fallback
      setTimeout(() => {
        const fallbackText = getLocalFallback(textToSend);
        const assistantMsg: ChatMessage = {
          id: `ast-fall-${Date.now()}`,
          sender: "assistant",
          text: fallbackText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          suggestedPrompts: SUGGESTED_PROMPTS.filter(p => p !== textToSend).slice(0, 3)
        };
        setMessages((prev) => [...prev, assistantMsg]);
        setIsTyping(false);
      }, 750);
      return;
    }

    setIsTyping(false);
  };

  const handleKeyPress = (e: KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSendMessage(inputValue);
    }
  };

  const getLocalFallback = (query: string): string => {
    const q = query.toLowerCase();
    if (q.includes("who") || q.includes("about") || q.includes("introduce")) {
      return "Sunkara Kasturi Akshaya is a B.Tech CSE (AI & ML) Graduate from Sphoorthy Engineering College. She combines deep learning (Python, TensorFlow, MediaPipe, OpenCV) with modern full-stack web applications (React, Node.js, Express.js, MongoDB, Flask). She completed her Full Stack Developer Internship at Credencer Technologies and is currently looking for her next career opportunity!";
    }
    if (q.includes("project") || q.includes("show me")) {
      return "Akshaya's main projects are:\n\n1. **CareerPath AI**: A career guidance and resume scoring system utilizing React, Node.js, Express.js, MongoDB, Tailwind CSS, and Gemini API.\n2. **Multilingual Voice & Sign Language Translator**: A computer vision translator built using Python, TensorFlow, MediaPipe, OpenCV, Streamlit, and Whisper with 96.11% accuracy.\n3. **COVID-19 Detection Using X-ray Images**: A medical imaging convolutional classifier built with Python, TensorFlow, CNN, and ResNet50.\n\nWhich of these would you like to discuss?";
    }
    if (q.includes("tech") || q.includes("know") || q.includes("language") || q.includes("framework")) {
      return "Akshaya is proficient in:\n\n* **AI/ML**: Artificial Intelligence, Machine Learning, Deep Learning, Natural Language Processing, Generative AI, Agentic AI, TensorFlow, Keras, MediaPipe, OpenCV\n* **Web Stack**: React, Node.js, Express.js, Flask, HTML5, CSS3, JavaScript, Tailwind CSS, MongoDB\n* **Programming & Tools**: Python, VS Code, Git, GitHub, Vercel, Railway";
    }
    if (q.includes("careerpath")) {
      return "**CareerPath AI** is a full-stack platform built with React, Express, MongoDB, and Gemini API. It scores resumes against job listings and dynamically plots node-by-node career roadmaps connected to educational resources.";
    }
    if (q.includes("translator") || q.includes("sign")) {
      return "The **Multilingual Voice & Sign Language Translator** reads Indian Sign Language from live camera feeds. It uses MediaPipe to extract 21 coordinates per hand and a custom TensorFlow CNN to classify gestures with **96.11% model accuracy**, integrating text-to-speech output.";
    }
    if (q.includes("contact") || q.includes("hire") || q.includes("reach") || q.includes("phone") || q.includes("email")) {
      return "You can reach Sunkara Kasturi Akshaya directly via email: **sunkaraakshaya11@gmail.com** or phone: **+91 9110794273**. She is based in Hyderabad, India.";
    }
    if (q.includes("resume") || q.includes("cv") || q.includes("download")) {
      return "You can download her professional resume directly by clicking the **'Download Resume'** button on her profile or using the **Interactive CV Auditor** in her resume section.";
    }
    return "I am Akshaya's representative AI. I can answer questions about her B.Tech studies, projects, skills, internship at Credencer Technologies, or direct contact coordinates! What else can I help you find?";
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end" id="ai-assistant-root">
      {!isOpen && (
        <button
          onClick={() => {
            setIsOpen(true);
            setHasNewMessage(false);
          }}
          className="relative group p-4 rounded-full bg-gradient-to-r from-teal-500 to-blue-600 text-slate-950 font-bold shadow-[0_4px_25px_rgba(20,184,166,0.35)] cursor-pointer transition-all hover:scale-105 active:scale-95 flex items-center gap-2"
          id="assistant-open-trigger"
        >
          {hasNewMessage && (
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 flex items-center justify-center text-[8px] font-mono font-bold text-white animate-bounce">
              1
            </span>
          )}
          <Bot className="w-5 h-5 group-hover:rotate-6 transition-transform" />
          <span className="text-xs font-mono tracking-wide hidden sm:inline text-slate-950 font-bold pr-1 animate-pulse">Ask AI Rep</span>
        </button>
      )}

      {isOpen && (
        <div 
          className="w-[92vw] sm:w-[380px] h-[480px] rounded-2xl glass-panel-heavy border border-teal-500/30 shadow-[0_10px_40px_rgba(0,0,0,0.6)] flex flex-col overflow-hidden animate-float"
          id="assistant-chatbox"
          style={{ animationDuration: "10s" }}
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-teal-950/80 to-slate-900/90 px-4 py-3.5 border-b border-teal-500/20 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="relative">
                <div className="w-8 h-8 rounded-full bg-teal-500/20 border border-teal-400/40 flex items-center justify-center">
                  <Bot className="w-4.5 h-4.5 text-teal-400" />
                </div>
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-slate-950"></span>
              </div>
              <div>
                <h4 className="text-xs font-mono font-bold text-teal-400 tracking-wider">AKSHAYA'S AI AGENT</h4>
                <p className="text-[10px] text-gray-400">Personal Representative (Gemini)</p>
              </div>
            </div>

            <button 
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-950/80">
            {messages.map((msg) => (
              <div 
                key={msg.id} 
                className={`flex gap-2.5 ${msg.sender === "user" ? "flex-row-reverse" : "flex-row"}`}
              >
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] shrink-0 border ${
                  msg.sender === "user" 
                    ? "bg-blue-950/80 text-blue-400 border-blue-500/20" 
                    : "bg-teal-950/80 text-teal-400 border-teal-500/20"
                }`}>
                  {msg.sender === "user" ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
                </div>

                <div className="max-w-[80%] space-y-1.5">
                  <div className={`p-3 rounded-2xl text-xs leading-relaxed whitespace-pre-wrap ${
                    msg.sender === "user"
                      ? "bg-blue-600 text-white rounded-tr-none"
                      : "bg-slate-900 text-gray-200 border border-white/5 rounded-tl-none"
                  }`}>
                    {msg.text}
                  </div>

                  <div className={`text-[9px] font-mono text-gray-500 ${msg.sender === "user" ? "text-right" : "text-left"}`}>
                    {msg.timestamp}
                  </div>

                  {msg.suggestedPrompts && msg.suggestedPrompts.length > 0 && (
                    <div className="flex flex-col gap-1.5 pt-1.5">
                      {msg.suggestedPrompts.map((p) => (
                        <button
                          key={p}
                          onClick={() => handleSendMessage(p)}
                          className="text-[10px] text-left px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-850 border border-teal-500/10 hover:border-teal-400/40 text-gray-300 transition-all font-mono cursor-pointer"
                        >
                          → {p}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-2.5 flex-row">
                <div className="w-6 h-6 rounded-full bg-teal-950/80 text-teal-400 border border-teal-500/20 flex items-center justify-center shrink-0">
                  <Bot className="w-3.5 h-3.5" />
                </div>
                <div className="bg-slate-900 text-gray-400 p-3 rounded-2xl rounded-tl-none border border-white/5 flex items-center gap-1.5 text-xs">
                  <span className="w-1.5 h-1.5 bg-teal-500 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></span>
                  <span className="w-1.5 h-1.5 bg-teal-500 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></span>
                  <span className="w-1.5 h-1.5 bg-teal-500 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></span>
                </div>
              </div>
            )}
            
            <div ref={messageEndRef} />
          </div>

          {/* Quick Toolbar */}
          <div className="bg-slate-900/40 px-3 py-2 border-t border-white/5 overflow-x-auto flex gap-1.5 scrollbar-thin">
            {SUGGESTED_PROMPTS.slice(0, 3).map((prompt) => (
              <button
                key={prompt}
                onClick={() => handleSendMessage(prompt)}
                className="text-[9px] font-mono bg-slate-950 px-2 py-1.5 rounded border border-white/5 hover:border-teal-500/30 text-gray-400 hover:text-teal-400 transition-all shrink-0 cursor-pointer"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input Panel */}
          <div className="p-3 bg-slate-900 border-t border-teal-500/20 flex gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Ask Akshaya's AI Representative..."
              className="flex-1 bg-slate-950 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-teal-500 font-mono"
            />
            <button
              onClick={() => handleSendMessage(inputValue)}
              disabled={!inputValue.trim()}
              className="p-2 bg-teal-500 hover:bg-teal-400 disabled:bg-slate-800 disabled:text-gray-500 text-slate-950 font-bold rounded-lg transition-all cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
