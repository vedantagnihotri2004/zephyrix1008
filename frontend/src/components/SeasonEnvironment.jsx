import { useEffect, useRef } from 'react';
import { useSeason } from '../context/SeasonContext';
import { SEASONS } from '../data/seasonsData';
import './SeasonEnvironment.css';

export default function SeasonEnvironment() {
  const { season, seasonConfig, reducedMotion } = useSeason();
  const canvasRef = useRef(null);

  useEffect(() => {
    if (reducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize, { passive: true });

    // Initialize seasonal particles
    const particleCount = season === SEASONS.MONSOON ? 65 : season === SEASONS.WINTER ? 48 : 34;
    const particles = Array.from({ length: particleCount }, () => {
      const isMonsoon = season === SEASONS.MONSOON;
      const isWinter = season === SEASONS.WINTER;
      const isSummer = season === SEASONS.SUMMER;

      return {
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 3 + 1,
        speedX: isMonsoon ? (Math.random() - 0.5) * 0.4 : (Math.random() - 0.5) * 0.2,
        speedY: isMonsoon ? Math.random() * 4.8 + 2.8 : isWinter ? Math.random() * 0.6 + 0.2 : isSummer ? Math.random() * 0.22 + 0.08 : (Math.random() - 0.5) * 0.3 + 0.2,
        opacity: Math.random() * 0.4 + 0.1,
        angle: Math.random() * Math.PI * 2,
        angularSpeed: (Math.random() - 0.5) * 0.02,
        length: isMonsoon ? Math.random() * 18 + 10 : 0,
      };
    });

    // Render Loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const color = seasonConfig.accent;

      particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;
        p.angle += p.angularSpeed;

        // Wrap around boundaries
        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;
        if (p.y < -20) p.y = height + 20;
        if (p.y > height + 20) p.y = -20;

        ctx.save();
        ctx.globalAlpha = p.opacity;

        if (season === SEASONS.SPRING) {
          ctx.translate(p.x, p.y);
          ctx.rotate(p.angle);
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 2, p.size, p.angle, 0, Math.PI * 2);
          ctx.fill();
        } else if (season === SEASONS.SUMMER) {
          ctx.strokeStyle = color;
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(p.x - p.size * 3, p.y);
          ctx.lineTo(p.x + p.size * 3, p.y);
          ctx.moveTo(p.x, p.y - p.size * 3);
          ctx.lineTo(p.x, p.y + p.size * 3);
          ctx.stroke();

          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 1.7, 0, Math.PI * 2);
          ctx.fill();
        } else if (season === SEASONS.MONSOON) {
          ctx.strokeStyle = color;
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - p.speedX * 3, p.y + p.length);
          ctx.stroke();
        } else if (season === SEASONS.AUTUMN) {
          ctx.translate(p.x, p.y);
          ctx.rotate(p.angle);
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.moveTo(0, -p.size * 2);
          ctx.lineTo(p.size * 1.5, 0);
          ctx.lineTo(0, p.size * 2);
          ctx.lineTo(-p.size * 1.5, 0);
          ctx.closePath();
          ctx.fill();
        } else if (season === SEASONS.WINTER) {
          ctx.strokeStyle = color;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(p.x - p.size * 2, p.y);
          ctx.lineTo(p.x + p.size * 2, p.y);
          ctx.moveTo(p.x, p.y - p.size * 2);
          ctx.lineTo(p.x, p.y + p.size * 2);
          ctx.moveTo(p.x - p.size * 1.4, p.y - p.size * 1.4);
          ctx.lineTo(p.x + p.size * 1.4, p.y + p.size * 1.4);
          ctx.moveTo(p.x - p.size * 1.4, p.y + p.size * 1.4);
          ctx.lineTo(p.x + p.size * 1.4, p.y - p.size * 1.4);
          ctx.stroke();
        }

        ctx.restore();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [season, seasonConfig, reducedMotion]);

  return (
    <div className={`season-environment-layer season-${season}`} aria-hidden="true">
      {/* Subtle SVG Background Environment Details */}
      <svg className="season-svg-overlay" width="100%" height="100%" fill="none">
        {season === SEASONS.SPRING && (
          <g stroke={seasonConfig.accent} strokeWidth="0.5" opacity="0.12">
            <path d="M-50,200 Q200,50 400,300 T900,100" />
            <path d="M100,600 Q500,400 900,800" />
          </g>
        )}
        {season === SEASONS.SUMMER && (
          <g stroke={seasonConfig.accent} strokeWidth="0.4" opacity="0.08">
            <line x1="0" y1="0" x2="600" y2="900" />
            <line x1="200" y1="0" x2="800" y2="900" />
            <line x1="400" y1="0" x2="1000" y2="900" />
          </g>
        )}
        {season === SEASONS.MONSOON && (
          <g stroke={seasonConfig.accent} strokeWidth="0.6" opacity="0.1">
            <circle cx="20%" cy="35%" r="180" strokeDasharray="4 8" />
            <circle cx="75%" cy="65%" r="240" strokeDasharray="3 9" />
          </g>
        )}
        {season === SEASONS.AUTUMN && (
          <g stroke={seasonConfig.accent} strokeWidth="0.5" opacity="0.1">
            <path d="M0,100 Q400,300 800,150 T1400,400" strokeDasharray="6 6" />
          </g>
        )}
        {season === SEASONS.WINTER && (
          <g stroke={seasonConfig.accent} strokeWidth="0.4" opacity="0.08">
            <polygon points="100,50 150,150 50,150" />
            <polygon points="850,450 900,550 800,550" />
          </g>
        )}
      </svg>

      {/* Particle Canvas */}
      {!reducedMotion && <canvas ref={canvasRef} className="season-particle-canvas" />}
    </div>
  );
}
