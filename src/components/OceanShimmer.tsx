import { useEffect, useRef } from 'react';

interface Props {
  active: boolean;
}

export default function OceanShimmer({ active }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const activeRef = useRef(active);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();

    let time = 0;

    const draw = () => {
      time += 0.015;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (activeRef.current) {
        // Horizontal shimmer lines
        for (let i = 0; i < 12; i++) {
          const y = (canvas.height * 0.05) + i * (canvas.height * 0.08);
          const offset = Math.sin(time + i * 0.7) * 20;
          const alpha = (Math.sin(time * 1.3 + i * 0.5) * 0.5 + 0.5) * 0.15;

          ctx.beginPath();
          ctx.moveTo(10 + offset, y);
          ctx.quadraticCurveTo(
            canvas.width * 0.3 + Math.sin(time + i) * 30,
            y + 8,
            canvas.width * 0.6 + offset * 0.5,
            y + 3,
          );
          ctx.quadraticCurveTo(
            canvas.width * 0.8 + Math.cos(time + i) * 20,
            y,
            canvas.width - 10,
            y + 5,
          );
          ctx.strokeStyle = `rgba(100, 180, 255, ${alpha})`;
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }

        // Bioluminescent particles
        for (let i = 0; i < 20; i++) {
          const x = (Math.sin(time * 0.3 + i * 1.2) * 0.5 + 0.5) * canvas.width;
          const y = (Math.cos(time * 0.2 + i * 0.9) * 0.5 + 0.5) * canvas.height;
          const alpha = (Math.sin(time * 2 + i) * 0.5 + 0.5) * 0.25;
          const r = Math.random() * 2 + 1;

          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(80, 200, 255, ${alpha})`;
          ctx.fill();
        }
      }

      animRef.current = requestAnimationFrame(draw);
    };

    animRef.current = requestAnimationFrame(draw);

    return () => cancelAnimationFrame(animRef.current);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
      }}
    />
  );
}
