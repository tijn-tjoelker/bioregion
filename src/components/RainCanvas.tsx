import { useEffect, useRef } from 'react';

interface Drop {
  x: number;
  y: number;
  speed: number;
  length: number;
  opacity: number;
}

interface Props {
  active: boolean;
  containerRef: React.RefObject<HTMLDivElement | null>;
  originX: number; // 0-1 relative
  originY: number;
  spread: number;
}

export default function RainCanvas({ active, containerRef, originX, originY, spread }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dropsRef = useRef<Drop[]>([]);
  const animRef = useRef<number>(0);
  const activeRef = useRef(active);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;

    const container = containerRef.current;
    if (!container) return;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      canvas.width = rect.width || window.innerWidth;
      canvas.height = rect.height || window.innerHeight;
    };
    resize();

    // Initialize drops
    dropsRef.current = Array.from({ length: 40 }, () => ({
      x: (originX + (Math.random() - 0.5) * spread) * (canvas.width),
      y: (originY * canvas.height) + Math.random() * 60,
      speed: Math.random() * 3 + 2,
      length: Math.random() * 12 + 6,
      opacity: Math.random() * 0.5 + 0.2,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (activeRef.current) {
        dropsRef.current.forEach((drop) => {
          ctx.beginPath();
          ctx.moveTo(drop.x, drop.y);
          ctx.lineTo(drop.x - 1, drop.y + drop.length);
          ctx.strokeStyle = `rgba(180, 210, 240, ${drop.opacity})`;
          ctx.lineWidth = 1;
          ctx.stroke();

          drop.y += drop.speed;

          if (drop.y > canvas.height * 0.95) {
            drop.y = originY * canvas.height + Math.random() * 20;
            drop.x = (originX + (Math.random() - 0.5) * spread) * canvas.width;
          }
        });
      }

      animRef.current = requestAnimationFrame(draw);
    };

    animRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animRef.current);
    };
  }, [containerRef, originX, originY, spread]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 5,
      }}
    />
  );
}
