import { useEffect, useRef, useState } from "react";

export default function SpaceBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let width = 0;
    let height = 0;

    interface Particle {
      x: number;
      y: number;
      size: number;
      baseX: number;
      baseY: number;
      density: number;
      speedX: number;
      speedY: number;
      color: string;
    }

    let particles: Particle[] = [];
    const mouse = {
      x: -1000,
      y: -1000,
      radius: 120,
    };

    const colors = [
      "rgba(20, 184, 166, 0.4)", // Teal
      "rgba(59, 130, 246, 0.3)", // Blue
      "rgba(139, 92, 246, 0.3)", // Purple
      "rgba(244, 63, 94, 0.2)",  // Rose
    ];

    function initParticles() {
      particles = [];
      const numberOfParticles = Math.min(100, Math.floor((width * height) / 14000));
      for (let i = 0; i < numberOfParticles; i++) {
        const size = Math.random() * 2 + 0.5;
        const x = Math.random() * width;
        const y = Math.random() * height;
        particles.push({
          x,
          y,
          size,
          baseX: x,
          baseY: y,
          density: Math.random() * 30 + 1,
          speedX: (Math.random() - 0.5) * 0.3,
          speedY: (Math.random() - 0.5) * 0.3,
          color: colors[Math.floor(Math.random() * colors.length)],
        });
      }
    }

    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        const { width: newWidth, height: newHeight } = entry.contentRect;
        width = newWidth;
        height = newHeight;
        canvas.width = newWidth;
        canvas.height = newHeight;
        initParticles();
      }
    });

    resizeObserver.observe(container);

    // Track mouse
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    window.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", handleMouseLeave);

    // Animation Loop
    function animate() {
      ctx.fillStyle = "rgba(3, 7, 18, 0.15)"; // Soft trails
      ctx.fillRect(0, 0, width, height);

      // Draw faint background nebulae glows
      ctx.beginPath();
      const radialGradient = ctx.createRadialGradient(
        width * 0.7, height * 0.3, 10,
        width * 0.7, height * 0.3, width * 0.4
      );
      radialGradient.addColorStop(0, "rgba(99, 102, 241, 0.04)"); // Indigo
      radialGradient.addColorStop(0.5, "rgba(20, 184, 166, 0.02)"); // Teal
      radialGradient.addColorStop(1, "transparent");
      ctx.fillStyle = radialGradient;
      ctx.fillRect(0, 0, width, height);

      ctx.beginPath();
      const radialGradient2 = ctx.createRadialGradient(
        width * 0.2, height * 0.8, 10,
        width * 0.2, height * 0.8, width * 0.35
      );
      radialGradient2.addColorStop(0, "rgba(139, 92, 246, 0.04)"); // Purple
      radialGradient2.addColorStop(0.5, "rgba(244, 63, 94, 0.01)"); // Rose
      radialGradient2.addColorStop(1, "transparent");
      ctx.fillStyle = radialGradient2;
      ctx.fillRect(0, 0, width, height);

      // Render and update particles
      particles.forEach((p) => {
        // Star twinkling drift
        p.x += p.speedX;
        p.y += p.speedY;

        // Boundary wrap
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        // Interactive mouse gravity push
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < mouse.radius) {
          const forceDirectionX = dx / distance;
          const forceDirectionY = dy / distance;
          const maxDistance = mouse.radius;
          const force = (maxDistance - distance) / maxDistance;
          const directionX = forceDirectionX * force * p.density * 0.8;
          const directionY = forceDirectionY * force * p.density * 0.8;

          // Pull slightly towards mouse
          p.x -= directionX;
          p.y -= directionY;
        }

        // Draw star
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        // Subtle connections if close
        if (distance < mouse.radius * 0.7) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(20, 184, 166, ${0.1 * (1 - distance / (mouse.radius * 0.7))})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      });

      animationId = requestAnimationFrame(animate);
    }

    animate();

    return () => {
      resizeObserver.disconnect();
      cancelAnimationFrame(animationId);
      window.removeEventListener("mousemove", handleMouseMove);
      if (canvas) {
        canvas.removeEventListener("mouseleave", handleMouseLeave);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0"
    >
      <canvas
        ref={canvasRef}
        className="block w-full h-full pointer-events-auto opacity-75"
      />
    </div>
  );
}
