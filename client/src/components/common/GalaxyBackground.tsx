import React, { useEffect, useRef } from 'react';
import { useGame } from '../../context/GameContext';

export const GalaxyBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { reducedMotion } = useGame();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // Particle Stars
    const starCount = reducedMotion ? 40 : 140;
    const stars = Array.from({ length: starCount }).map(() => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 2 + 0.5,
      speedX: (Math.random() - 0.5) * (reducedMotion ? 0 : 0.3),
      speedY: (Math.random() - 0.5) * (reducedMotion ? 0 : 0.3),
      opacity: Math.random() * 0.8 + 0.2,
      pulseSpeed: Math.random() * 0.02 + 0.005,
      color: ['#00E5FF', '#8B5CF6', '#EC4899', '#FFD700', '#F8FAFC'][Math.floor(Math.random() * 5)]
    }));

    // Floating Nebulae
    const nebulae = [
      { x: width * 0.2, y: height * 0.3, radius: 240, color: 'rgba(139, 92, 246, 0.08)' },
      { x: width * 0.8, y: height * 0.7, radius: 280, color: 'rgba(0, 229, 255, 0.07)' },
      { x: width * 0.5, y: height * 0.85, radius: 220, color: 'rgba(236, 72, 153, 0.06)' },
    ];

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Deep space background gradient
      const bgGradient = ctx.createLinearGradient(0, 0, width, height);
      bgGradient.addColorStop(0, '#050510');
      bgGradient.addColorStop(0.5, '#070B1F');
      bgGradient.addColorStop(1, '#050510');
      ctx.fillStyle = bgGradient;
      ctx.fillRect(0, 0, width, height);

      // Draw Nebulae
      nebulae.forEach(neb => {
        const radGrad = ctx.createRadialGradient(neb.x, neb.y, 0, neb.x, neb.y, neb.radius);
        radGrad.addColorStop(0, neb.color);
        radGrad.addColorStop(1, 'rgba(5, 5, 16, 0)');
        ctx.fillStyle = radGrad;
        ctx.beginPath();
        ctx.arc(neb.x, neb.y, neb.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw subtle grid
      ctx.strokeStyle = 'rgba(0, 229, 255, 0.018)';
      ctx.lineWidth = 1;
      const gridSize = 60;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw Stars
      stars.forEach(star => {
        if (!reducedMotion) {
          star.x += star.speedX;
          star.y += star.speedY;

          if (star.x < 0) star.x = width;
          if (star.x > width) star.x = 0;
          if (star.y < 0) star.y = height;
          if (star.y > height) star.y = 0;

          star.opacity += star.pulseSpeed;
          if (star.opacity > 1 || star.opacity < 0.2) {
            star.pulseSpeed = -star.pulseSpeed;
          }
        }

        ctx.fillStyle = star.color;
        ctx.globalAlpha = star.opacity;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.globalAlpha = 1.0;
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[-1] w-full h-full"
    />
  );
};
