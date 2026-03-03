import React, { useEffect, useRef } from 'react';

interface AudioVisualizerProps {
  isPlaying: boolean;
  volume: number; // 0 to 1
}

const AudioVisualizer: React.FC<AudioVisualizerProps> = ({ isPlaying, volume }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let phase = 0;

    const render = () => {
      // Clear with transparency
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      const maxRadius = (canvas.width / 2) - 5;
      
      // Dynamic radius based on volume
      const baseRadius = 10;
      const dynamicRadius = baseRadius + (volume * 40);
      
      phase += 0.1;

      if (isPlaying) {
        // Core Glow
        const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, dynamicRadius);
        gradient.addColorStop(0, 'rgba(255, 255, 255, 0.9)');
        gradient.addColorStop(0.4, 'rgba(56, 189, 248, 0.6)'); // Cyan-400
        gradient.addColorStop(1, 'rgba(59, 130, 246, 0)');   // Blue-500 transparent

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(centerX, centerY, dynamicRadius, 0, 2 * Math.PI);
        ctx.fill();

        // Outer Rings (Cinematic Ripple)
        ctx.strokeStyle = `rgba(147, 197, 253, ${Math.max(0, 0.5 - volume)})`; // Blue-300
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(centerX, centerY, baseRadius + 5 + Math.sin(phase) * 2, 0, 2 * Math.PI);
        ctx.stroke();

        if (volume > 0.05) {
            ctx.strokeStyle = `rgba(56, 189, 248, 0.8)`; // Cyan
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(centerX, centerY, dynamicRadius * 0.8, 0, 2 * Math.PI);
            ctx.stroke();
        }

      } else {
        // Idle breathing state
        const idleRadius = 8 + Math.sin(phase * 0.5) * 2;
        ctx.fillStyle = 'rgba(148, 163, 184, 0.5)'; // Slate-400
        ctx.beginPath();
        ctx.arc(centerX, centerY, idleRadius, 0, 2 * Math.PI);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [isPlaying, volume]);

  return (
    <canvas 
      ref={canvasRef} 
      width={100} 
      height={100} 
      className="w-full h-full object-cover"
    />
  );
};

export default AudioVisualizer;