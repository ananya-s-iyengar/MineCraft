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

    // Dynamic 3D Isometric Voxel Cube Class
    interface VoxelCube {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      rotSpeed: number;
      angle: number;
      colorTop: string;
      colorLeft: string;
      colorRight: string;
      glowColor: string;
      pulse: number;
    }

    const cubePalette = [
      { top: '#10B981', left: '#059669', right: '#047857', glow: 'rgba(16, 185, 129, 0.45)' }, // Emerald
      { top: '#00F0FF', left: '#0284C7', right: '#0369A1', glow: 'rgba(0, 240, 255, 0.45)' },  // Diamond
      { top: '#FF2E93', left: '#BE185D', right: '#9D174D', glow: 'rgba(255, 46, 147, 0.4)' },  // Nether Redstone
      { top: '#8B5CF6', left: '#6D28D9', right: '#5B21B6', glow: 'rgba(139, 92, 246, 0.4)' },  // Ender Shard
      { top: '#FFB800', left: '#D97706', right: '#B45309', glow: 'rgba(255, 184, 0, 0.4)' },   // Gold Ingot
    ];

    const cubeCount = reducedMotion ? 8 : 22;
    const cubes: VoxelCube[] = Array.from({ length: cubeCount }).map(() => {
      const p = cubePalette[Math.floor(Math.random() * cubePalette.length)];
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 22 + 14,
        speedX: (Math.random() - 0.5) * (reducedMotion ? 0 : 0.45),
        speedY: -(Math.random() * 0.35 + 0.15),
        rotSpeed: (Math.random() - 0.5) * 0.015,
        angle: Math.random() * Math.PI * 2,
        colorTop: p.top,
        colorLeft: p.left,
        colorRight: p.right,
        glowColor: p.glow,
        pulse: Math.random() * Math.PI
      };
    });

    // Glowing Dust Particles
    const dustCount = reducedMotion ? 30 : 90;
    const dustParticles = Array.from({ length: dustCount }).map(() => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 2.5 + 1,
      speedY: -(Math.random() * 0.4 + 0.1),
      speedX: (Math.random() - 0.5) * 0.2,
      opacity: Math.random() * 0.7 + 0.2,
      color: ['#10B981', '#00F0FF', '#FF2E93', '#FFB800', '#F8FAFC'][Math.floor(Math.random() * 5)]
    }));

    // Draw an Isometric Minecraft Voxel Block
    const drawIsometricCube = (
      c: VoxelCube,
      time: number
    ) => {
      ctx.save();
      ctx.translate(c.x, c.y);
      ctx.rotate(c.angle);

      const s = c.size;
      const h = s * 0.866; // cos(30 deg)

      // Outer Glow
      ctx.shadowColor = c.glowColor;
      ctx.shadowBlur = 15;

      // Top Face
      ctx.fillStyle = c.colorTop;
      ctx.beginPath();
      ctx.moveTo(0, -h);
      ctx.lineTo(s, -h * 0.5);
      ctx.lineTo(0, 0);
      ctx.lineTo(-s, -h * 0.5);
      ctx.closePath();
      ctx.fill();

      // Left Face
      ctx.fillStyle = c.colorLeft;
      ctx.beginPath();
      ctx.moveTo(-s, -h * 0.5);
      ctx.lineTo(0, 0);
      ctx.lineTo(0, s);
      ctx.lineTo(-s, s - h * 0.5);
      ctx.closePath();
      ctx.fill();

      // Right Face
      ctx.fillStyle = c.colorRight;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(s, -h * 0.5);
      ctx.lineTo(s, s - h * 0.5);
      ctx.lineTo(0, s);
      ctx.closePath();
      ctx.fill();

      // Subtle pixel grid highlight line on top
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.restore();
    };

    let tick = 0;

    const render = () => {
      tick += 0.015;
      ctx.clearRect(0, 0, width, height);

      // 1. Deep Modern Obsidian Backdrop with Subtle Aurora Glow
      const bg = ctx.createLinearGradient(0, 0, width, height);
      bg.addColorStop(0, '#04050E');
      bg.addColorStop(0.4, '#070C1E');
      bg.addColorStop(0.8, '#0B091B');
      bg.addColorStop(1, '#04050E');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      // 2. Animated Aurora Plasma Waves
      const auroraGradient1 = ctx.createRadialGradient(
        width * 0.25 + Math.sin(tick * 0.6) * 120,
        height * 0.35 + Math.cos(tick * 0.4) * 80,
        0,
        width * 0.25,
        height * 0.35,
        width * 0.45
      );
      auroraGradient1.addColorStop(0, 'rgba(16, 185, 129, 0.12)'); // Emerald
      auroraGradient1.addColorStop(0.6, 'rgba(0, 240, 255, 0.06)'); // Cyan
      auroraGradient1.addColorStop(1, 'transparent');
      ctx.fillStyle = auroraGradient1;
      ctx.fillRect(0, 0, width, height);

      const auroraGradient2 = ctx.createRadialGradient(
        width * 0.8 + Math.cos(tick * 0.5) * 100,
        height * 0.7 + Math.sin(tick * 0.7) * 90,
        0,
        width * 0.8,
        height * 0.7,
        width * 0.5
      );
      auroraGradient2.addColorStop(0, 'rgba(255, 46, 147, 0.09)'); // Magenta
      auroraGradient2.addColorStop(0.5, 'rgba(139, 92, 246, 0.06)'); // Violet
      auroraGradient2.addColorStop(1, 'transparent');
      ctx.fillStyle = auroraGradient2;
      ctx.fillRect(0, 0, width, height);

      // 3. Perspective Cyber Voxel Grid Ground Floor
      ctx.save();
      ctx.strokeStyle = 'rgba(16, 185, 129, 0.035)';
      ctx.lineWidth = 1;
      const gridSize = 45;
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
      ctx.restore();

      // 4. Draw Floating Isometric Voxel Blocks
      cubes.forEach(c => {
        if (!reducedMotion) {
          c.x += c.speedX;
          c.y += c.speedY;
          c.angle += c.rotSpeed;

          // Wrap screen bounds
          if (c.y < -c.size * 2) {
            c.y = height + c.size;
            c.x = Math.random() * width;
          }
          if (c.x < -c.size * 2) c.x = width + c.size;
          if (c.x > width + c.size * 2) c.x = -c.size;
        }

        drawIsometricCube(c, tick);
      });

      // 5. Draw Floating Radiant Dust Particles
      dustParticles.forEach(d => {
        if (!reducedMotion) {
          d.y += d.speedY;
          d.x += d.speedX;

          if (d.y < 0) {
            d.y = height;
            d.x = Math.random() * width;
          }
        }

        ctx.fillStyle = d.color;
        ctx.globalAlpha = d.opacity;
        ctx.fillRect(d.x, d.y, d.size, d.size); // Square Minecraft style particles!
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
