import { useEffect, useState, useRef } from "react";
import { PORTFOLIO_OWNER } from "../data";

export default function InteractiveGlobe() {
  const [rotation, setRotation] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const requestRef = useRef<number | null>(null);

  useEffect(() => {
    const animate = () => {
      setRotation((prev) => (prev + (isHovered ? 0.15 : 0.45)) % 360);
      requestRef.current = requestAnimationFrame(animate);
    };
    requestRef.current = requestAnimationFrame(animate);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [isHovered]);

  // Project Hyderabad coordinates onto the spinning orthographic viewport
  // Lat: 17.3850 N, Lng: 78.4867 E
  // We can calculate simple simulated projection values
  const angleRad = ((rotation + PORTFOLIO_OWNER.lng) * Math.PI) / 180;
  const pinX = 150 + 90 * Math.cos(PORTFOLIO_OWNER.lat * Math.PI / 180) * Math.sin(angleRad);
  const pinY = 150 - 90 * Math.sin(PORTFOLIO_OWNER.lat * Math.PI / 180);
  // Is the pin on the front-facing side of the globe?
  const isFront = Math.cos(angleRad) >= 0;

  return (
    <div 
      className="relative flex flex-col items-center justify-center p-6 rounded-2xl glass-card-glow border border-teal-500/15 overflow-hidden"
      id="geo-globe-container"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="absolute top-0 left-0 w-full p-3 bg-gradient-to-r from-teal-950/40 to-transparent flex items-center justify-between border-b border-white/5">
        <span className="text-xs font-mono text-teal-400 tracking-wider font-semibold">GEOSPATIAL COORDS</span>
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-pulse"></span>
          <span className="text-[10px] font-mono text-gray-400">ACTIVE FEED</span>
        </div>
      </div>

      {/* Interactive Globe Stage */}
      <div className="relative w-64 h-64 mt-6 flex items-center justify-center">
        {/* Glow behind globe */}
        <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-teal-500/10 via-blue-600/5 to-purple-600/10 blur-xl animate-pulse-slow"></div>
        <div className="absolute inset-8 rounded-full border border-teal-500/20 animate-spin-slow"></div>

        {/* SVG Globe */}
        <svg 
          viewBox="0 0 300 300" 
          className="w-full h-full relative z-10 filter drop-shadow-[0_0_15px_rgba(20,184,166,0.15)]"
          id="vector-globe-svg"
        >
          <defs>
            <radialGradient id="globeGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="70%" stopColor="#020617" />
              <stop offset="100%" stopColor="#115e59" stopOpacity="0.4" />
            </radialGradient>
            <radialGradient id="glowAtmosphere" cx="50%" cy="50%" r="50%">
              <stop offset="85%" stopColor="#000000" stopOpacity="0" />
              <stop offset="98%" stopColor="#14b8a6" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.6" />
            </radialGradient>
            <clipPath id="globeClip">
              <circle cx="150" cy="150" r="100" />
            </clipPath>
          </defs>

          {/* Outer Atmosphere Glow Circle */}
          <circle cx="150" cy="150" r="103" fill="url(#glowAtmosphere)" />

          {/* Globe Spherical Surface */}
          <circle cx="150" cy="150" r="100" fill="url(#globeGrad)" stroke="#14b8a6" strokeWidth="1" strokeOpacity="0.4" />

          {/* Grid lines clipped inside the sphere */}
          <g clipPath="url(#globeClip)">
            {/* Latitude Grid Lines */}
            <line x1="50" y1="90" x2="250" y2="90" stroke="rgba(20, 184, 166, 0.08)" strokeWidth="1" />
            <line x1="50" y1="120" x2="250" y2="120" stroke="rgba(20, 184, 166, 0.12)" strokeWidth="1" />
            <line x1="50" y1="150" x2="250" y2="150" stroke="rgba(20, 184, 166, 0.2)" strokeWidth="1.5" />
            <line x1="50" y1="180" x2="250" y2="180" stroke="rgba(20, 184, 166, 0.12)" strokeWidth="1" />
            <line x1="50" y1="210" x2="250" y2="210" stroke="rgba(20, 184, 166, 0.08)" strokeWidth="1" />

            {/* Rotating Longitude Grid Lines */}
            {Array.from({ length: 12 }).map((_, i) => {
              const lineRot = (rotation + i * 30) % 180;
              const isFlipped = lineRot > 90;
              const scaleX = Math.cos((lineRot * Math.PI) / 180);
              return (
                <ellipse
                  key={i}
                  cx="150"
                  cy="150"
                  rx={Math.abs(100 * scaleX)}
                  ry="100"
                  fill="none"
                  stroke={`rgba(20, 184, 166, ${isFlipped ? 0.06 : 0.18})`}
                  strokeWidth={isFlipped ? "0.75" : "1.25"}
                />
              );
            })}

            {/* Simulated Continent Clusters */}
            {Array.from({ length: 6 }).map((_, i) => {
              const baseAngle = i * 60 + rotation;
              const rad = (baseAngle * Math.PI) / 180;
              const x1 = 150 + 75 * Math.sin(rad);
              const y1 = 150 + 20 * Math.cos(rad + i);
              const size = 15 + (i % 3) * 10;
              const visible = Math.cos(rad) > -0.2; // roughly front side
              if (!visible) return null;
              return (
                <circle
                  key={i}
                  cx={x1}
                  cy={y1}
                  r={size}
                  fill="rgba(59, 130, 246, 0.07)"
                  filter="blur(4px)"
                />
              );
            })}

            {/* Hyderabad Pulsing Target Location Pin */}
            {isFront && (
              <g className="transition-all duration-300">
                {/* Ping waves */}
                <circle cx={pinX} cy={pinY} r="9" fill="none" stroke="#06b6d4" strokeWidth="1" className="animate-ping" style={{ transformOrigin: `${pinX}px ${pinY}px` }} />
                <circle cx={pinX} cy={pinY} r="14" fill="none" stroke="#14b8a6" strokeWidth="0.5" className="animate-pulse" style={{ transformOrigin: `${pinX}px ${pinY}px` }} />
                {/* Main pin core */}
                <circle cx={pinX} cy={pinY} r="4" fill="#14b8a6" />
                <circle cx={pinX} cy={pinY} r="2" fill="#ffffff" />
              </g>
            )}
          </g>

          {/* External Pointer to Hyderabad */}
          {isFront && (
            <path
              d={`M ${pinX} ${pinY} L ${pinX + 45} ${pinY - 45} h 35`}
              fill="none"
              stroke="#14b8a6"
              strokeWidth="1"
              strokeDasharray="3 3"
              className="animate-pulse"
            />
          )}
        </svg>

        {/* Floating geographic details pointing to Akshaya's location */}
        {isFront && (
          <div 
            className="absolute z-20 pointer-events-none text-[10px] font-mono text-white bg-slate-900/90 border border-teal-500/30 px-2.5 py-1.5 rounded shadow-lg backdrop-blur"
            style={{ 
              left: `${(pinX / 300) * 100 + 12}%`, 
              top: `${(pinY / 300) * 100 - 20}%` 
            }}
          >
            <div className="font-bold text-teal-400">HYDERABAD, IN</div>
            <div className="text-gray-400 text-[8px]">17.3850° N, 78.4867° E</div>
            <div className="text-slate-300 font-semibold text-[8px] mt-0.5">Akshaya's Workspace</div>
          </div>
        )}
      </div>

      <div className="mt-4 text-center">
        <h4 className="text-sm font-semibold font-display text-white">Interactive Location Node</h4>
        <p className="text-[11px] text-gray-400 mt-1 max-w-xs leading-relaxed">
          Spinning the telemetry globe shows the core operations cluster in Hyderabad, India. Hover over the sphere to slow down physical rotational loops.
        </p>
      </div>

      <div className="w-full grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-white/5 font-mono text-[10px] text-gray-400">
        <div className="bg-slate-950/50 p-2 rounded border border-white/5">
          <div className="text-gray-500 uppercase">Speed Limit</div>
          <div className="text-teal-400 font-bold mt-0.5">{isHovered ? "0.15°/F (SLOW)" : "0.45°/F (CRUISE)"}</div>
        </div>
        <div className="bg-slate-950/50 p-2 rounded border border-white/5">
          <div className="text-gray-500 uppercase">Latitude Target</div>
          <div className="text-white font-bold mt-0.5">{PORTFOLIO_OWNER.lat.toFixed(4)}° N</div>
        </div>
      </div>
    </div>
  );
}
