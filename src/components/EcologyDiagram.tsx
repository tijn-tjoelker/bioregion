import { useRef, useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';
import RainCanvas from './RainCanvas';
import OceanShimmer from './OceanShimmer';
import type { LayerContent } from '../data/content';

interface Props {
  activeSection: string | null;
  onElementClick: (layer: LayerContent) => void;
  layers: LayerContent[];
}

// Animated dashed root line
function RootLine({
  x1, y1, x2, y2, color, delay, curvature = 0, active
}: {
  x1: number; y1: number; x2: number; y2: number;
  color: string; delay: number; curvature?: number; active: boolean;
}) {
  const cx = x1 + curvature;
  const cy = (y1 + y2) / 2;
  const d = `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`;

  return (
    <motion.path
      d={d}
      stroke={color}
      strokeWidth={2}
      strokeDasharray="8 6"
      fill="none"
      strokeLinecap="round"
      initial={{ pathLength: 0, opacity: 0 }}
      animate={active ? { pathLength: 1, opacity: 0.8 } : { pathLength: 0, opacity: 0 }}
      transition={{ duration: 1.2, delay, ease: 'easeOut' }}
    />
  );
}

// Mountain shape
function Mountain({
  cx, cy, width, height, baseColor, peakColor, glowColor, onClick, active, isMain
}: {
  cx: number; cy: number; width: number; height: number;
  baseColor: string; peakColor: string; glowColor: string;
  onClick: () => void; active: boolean; isMain: boolean;
}) {
  const [hovered, setHovered] = useState(false);

  const topX = cx;
  const topY = cy - height;
  const leftX = cx - width / 2;
  const rightX = cx + width / 2;
  const bottomY = cy;

  const peakWidth = width * 0.22;
  const peakHeight = height * 0.22;

  // Inner darker face
  const innerLeft = cx - width * 0.28;
  const innerRight = cx + width * 0.28;

  return (
    <motion.g
      onClick={onClick}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      style={{ cursor: 'pointer' }}
      initial={{ opacity: 0, scale: 0.7 }}
      animate={active
        ? { opacity: 1, scale: 1, filter: (hovered || isMain) ? `drop-shadow(0 0 18px ${glowColor})` : `drop-shadow(0 0 6px ${glowColor}66)` }
        : { opacity: 0, scale: 0.7 }
      }
      transition={{ duration: 0.8, ease: 'backOut' }}
    >
      {/* Main mountain face */}
      <polygon
        points={`${topX},${topY} ${leftX},${bottomY} ${rightX},${bottomY}`}
        fill={baseColor}
      />
      {/* Inner shadow face */}
      <polygon
        points={`${topX},${topY} ${innerLeft},${bottomY} ${innerRight},${bottomY}`}
        fill={baseColor}
        style={{ filter: 'brightness(0.6)' }}
      />
      {/* Snow peak */}
      <polygon
        points={`${topX},${topY} ${topX - peakWidth},${topY + peakHeight} ${topX + peakWidth},${topY + peakHeight}`}
        fill={peakColor}
      />
      {/* Hover highlight */}
      {hovered && (
        <polygon
          points={`${topX},${topY} ${leftX},${bottomY} ${rightX},${bottomY}`}
          fill="white"
          opacity={0.08}
        />
      )}
    </motion.g>
  );
}

// Bird / wind strokes
function WindStrokes({ x, y, direction, active }: { x: number; y: number; direction: 1 | -1; active: boolean }) {
  const strokes = [
    { dx: 0, dy: 0, w: 28 },
    { dx: direction * 14, dy: -10, w: 18 },
    { dx: direction * -8, dy: 12, w: 22 },
  ];
  return (
    <motion.g
      initial={{ opacity: 0, x: direction * -30 }}
      animate={active ? { opacity: 0.7, x: 0 } : { opacity: 0, x: direction * -30 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      {strokes.map((s, i) => (
        <motion.g key={i}>
          {/* Wavy line */}
          <motion.path
            d={`M ${x + s.dx} ${y + s.dy} q ${s.w * 0.25} ${-4} ${s.w * 0.5} 0 q ${s.w * 0.25} 4 ${s.w * 0.5} 0`}
            stroke="rgba(200,220,255,0.75)"
            strokeWidth={1.5}
            fill="none"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={active ? { pathLength: 1 } : { pathLength: 0 }}
            transition={{ duration: 0.6, delay: i * 0.15 }}
          />
          {/* Small bird stroke accents */}
          <path
            d={`M ${x + s.dx + s.w * 0.45} ${y + s.dy - 6} l 5 4 l 5 -4`}
            stroke="rgba(200,220,255,0.5)"
            strokeWidth={1.2}
            fill="none"
            strokeLinecap="round"
          />
        </motion.g>
      ))}
    </motion.g>
  );
}

export default function EcologyDiagram({ activeSection, onElementClick, layers }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const springX = useSpring(0, { stiffness: 60, damping: 20 });
  const springY = useSpring(0, { stiffness: 60, damping: 20 });

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      springX.set(nx * 8);
      springY.set(ny * 5);
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, [springX, springY]);

  const allMountainsActive =
    activeSection === 'basin-amber' ||
    activeSection === 'basin-green' ||
    activeSection === 'basin-violet';

  const getLayer = (id: string) => layers.find((l) => l.id === id)!;

  // SVG viewBox: 0 0 800 900
  const VW = 800;
  const VH = 900;

  // Key positions
  const SUN_X = VW / 2, SUN_Y = 80;
  const CLOUD_X = VW / 2, CLOUD_Y = 220;
  const GROUND_Y = 520;
  const WATER_TOP = 535;
  const OCEAN_TOP = 700;

  // Mountains
  const M_CENTER = { cx: VW / 2, cy: GROUND_Y, w: 200, h: 180, base: '#2E7D32', peak: '#e8f5e9', glow: 'rgba(46,125,50,0.6)' };
  const M_LEFT = { cx: 215, cy: GROUND_Y, w: 130, h: 120, base: '#8B6914', peak: '#fdf6e3', glow: 'rgba(200,137,42,0.6)' };
  const M_RIGHT = { cx: 585, cy: GROUND_Y, w: 130, h: 120, base: '#6A1E75', peak: '#f3e5f5', glow: 'rgba(123,45,139,0.6)' };

  return (
    <div
      ref={containerRef}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: 700,
        margin: '0 auto',
      }}
    >
      <RainCanvas
        active={activeSection === 'governance'}
        containerRef={containerRef as React.RefObject<HTMLDivElement>}
        originX={0.5}
        originY={0.28}
        spread={0.22}
      />

      <svg
        viewBox={`0 0 ${VW} ${VH}`}
        style={{ width: '100%', display: 'block', overflow: 'visible' }}
      >
        <defs>
          {/* Sun radial gradient */}
          <radialGradient id="sunGrad" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#FFE566" />
            <stop offset="60%" stopColor="#F5A623" />
            <stop offset="100%" stopColor="#E07800" />
          </radialGradient>

          {/* Cloud gradient */}
          <radialGradient id="cloudGrad" cx="50%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#E8D9B5" />
            <stop offset="100%" stopColor="#C8B87A" />
          </radialGradient>

          {/* Water gradient */}
          <linearGradient id="waterGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1A3A6B" stopOpacity="0.95" />
            <stop offset="40%" stopColor="#0F2444" />
            <stop offset="100%" stopColor="#060d1f" />
          </linearGradient>

          {/* Ground gradient */}
          <linearGradient id="groundGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#2D5A1B" />
            <stop offset="100%" stopColor="#1A3A0E" />
          </linearGradient>

          {/* Ocean deep gradient */}
          <linearGradient id="oceanDeep" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0A1F4A" />
            <stop offset="100%" stopColor="#040a18" />
          </linearGradient>

          {/* Mountain glows */}
          <filter id="glowFilter" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="softGlow">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* ─── OCEAN LAYER ─── */}
        <motion.rect
          x={0} y={WATER_TOP} width={VW} height={VH - WATER_TOP}
          fill="url(#waterGrad)"
          initial={{ opacity: 0 }}
          animate={allMountainsActive || activeSection === 'watershed' || activeSection === 'ocean'
            ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1 }}
        />

        {/* ─── GROUND ─── */}
        <motion.rect
          x={0} y={GROUND_Y - 8} width={VW} height={20}
          fill="url(#groundGrad)"
          rx={2}
          initial={{ scaleX: 0, opacity: 0 }}
          animate={allMountainsActive ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
          style={{ originX: '50%' }}
          transition={{ duration: 0.8 }}
        />

        {/* ─── WATERSHED ROOTS ─── */}
        {/* Left mountain roots */}
        <RootLine x1={M_LEFT.cx - 25} y1={GROUND_Y} x2={M_LEFT.cx - 35} y2={OCEAN_TOP - 20} color="#C8892A" delay={0} curvature={-15} active={activeSection === 'watershed' || activeSection === 'ocean'} />
        <RootLine x1={M_LEFT.cx} y1={GROUND_Y} x2={M_LEFT.cx - 5} y2={OCEAN_TOP - 10} color="#C8892A" delay={0.15} curvature={5} active={activeSection === 'watershed' || activeSection === 'ocean'} />
        <RootLine x1={M_LEFT.cx + 25} y1={GROUND_Y} x2={M_LEFT.cx + 30} y2={OCEAN_TOP - 25} color="#8B6914" delay={0.3} curvature={12} active={activeSection === 'watershed' || activeSection === 'ocean'} />

        {/* Center mountain roots */}
        <RootLine x1={M_CENTER.cx - 30} y1={GROUND_Y} x2={M_CENTER.cx - 25} y2={OCEAN_TOP} color="#2E7D32" delay={0.1} curvature={-10} active={activeSection === 'watershed' || activeSection === 'ocean'} />
        <RootLine x1={M_CENTER.cx} y1={GROUND_Y} x2={M_CENTER.cx} y2={OCEAN_TOP + 10} color="#2E7D32" delay={0.2} curvature={0} active={activeSection === 'watershed' || activeSection === 'ocean'} />
        <RootLine x1={M_CENTER.cx + 30} y1={GROUND_Y} x2={M_CENTER.cx + 25} y2={OCEAN_TOP} color="#43A047" delay={0.35} curvature={10} active={activeSection === 'watershed' || activeSection === 'ocean'} />

        {/* Right mountain roots */}
        <RootLine x1={M_RIGHT.cx - 25} y1={GROUND_Y} x2={M_RIGHT.cx - 30} y2={OCEAN_TOP - 20} color="#7B2D8B" delay={0} curvature={-12} active={activeSection === 'watershed' || activeSection === 'ocean'} />
        <RootLine x1={M_RIGHT.cx} y1={GROUND_Y} x2={M_RIGHT.cx} y2={OCEAN_TOP - 5} color="#9C27B0" delay={0.2} curvature={5} active={activeSection === 'watershed' || activeSection === 'ocean'} />
        <RootLine x1={M_RIGHT.cx + 25} y1={GROUND_Y} x2={M_RIGHT.cx + 35} y2={OCEAN_TOP - 15} color="#7B2D8B" delay={0.35} curvature={18} active={activeSection === 'watershed' || activeSection === 'ocean'} />

        {/* ─── MOUNTAINS ─── */}
        <Mountain
          cx={M_LEFT.cx} cy={M_LEFT.cy} width={M_LEFT.w} height={M_LEFT.h}
          baseColor={M_LEFT.base} peakColor={M_LEFT.peak} glowColor={M_LEFT.glow}
          isMain={false}
          onClick={() => onElementClick(getLayer('basin-amber'))}
          active={allMountainsActive}
        />
        <Mountain
          cx={M_CENTER.cx} cy={M_CENTER.cy} width={M_CENTER.w} height={M_CENTER.h}
          baseColor={M_CENTER.base} peakColor={M_CENTER.peak} glowColor={M_CENTER.glow}
          isMain={activeSection === 'basin-green'}
          onClick={() => onElementClick(getLayer('basin-green'))}
          active={allMountainsActive}
        />
        <Mountain
          cx={M_RIGHT.cx} cy={M_RIGHT.cy} width={M_RIGHT.w} height={M_RIGHT.h}
          baseColor={M_RIGHT.base} peakColor={M_RIGHT.peak} glowColor={M_RIGHT.glow}
          isMain={false}
          onClick={() => onElementClick(getLayer('basin-violet'))}
          active={allMountainsActive}
        />

        {/* Mountain labels */}
        {allMountainsActive && (
          <>
            <motion.text x={M_LEFT.cx} y={GROUND_Y + 22} textAnchor="middle"
              fill="#C8892A" fontSize={11} fontFamily="Lato, sans-serif" letterSpacing="0.08em"
              initial={{ opacity: 0 }} animate={{ opacity: 0.9 }} transition={{ delay: 0.8 }}>
              Río Gaira
            </motion.text>
            <motion.text x={M_CENTER.cx} y={GROUND_Y + 22} textAnchor="middle"
              fill="#66BB6A" fontSize={11} fontFamily="Lato, sans-serif" letterSpacing="0.08em"
              initial={{ opacity: 0 }} animate={{ opacity: 0.9 }} transition={{ delay: 0.9 }}>
              Sierra Nevada
            </motion.text>
            <motion.text x={M_RIGHT.cx} y={GROUND_Y + 22} textAnchor="middle"
              fill="#BA68C8" fontSize={11} fontFamily="Lato, sans-serif" letterSpacing="0.08em"
              initial={{ opacity: 0 }} animate={{ opacity: 0.9 }} transition={{ delay: 1.0 }}>
              Río Córdoba
            </motion.text>
          </>
        )}

        {/* ─── WIND / BIRDS ─── */}
        <WindStrokes x={55} y={195} direction={1} active={activeSection === 'alliance'} />
        <WindStrokes x={55} y={230} direction={1} active={activeSection === 'alliance'} />
        <WindStrokes x={580} y={185} direction={-1} active={activeSection === 'alliance'} />
        <WindStrokes x={580} y={220} direction={-1} active={activeSection === 'alliance'} />

        {/* Alliance dashed side lines */}
        {activeSection === 'alliance' && (
          <>
            <motion.line x1={50} y1={255} x2={180} y2={CLOUD_Y + 10}
              stroke="rgba(200,220,255,0.3)" strokeWidth={1} strokeDasharray="4 6"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8 }} />
            <motion.line x1={750} y1={245} x2={620} y2={CLOUD_Y + 10}
              stroke="rgba(200,220,255,0.3)" strokeWidth={1} strokeDasharray="4 6"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8 }} />
          </>
        )}

        {/* ─── CLOUD ─── */}
        <motion.g
          onClick={() => onElementClick(getLayer('governance'))}
          style={{ cursor: 'pointer' }}
          initial={{ opacity: 0, y: -30 }}
          animate={
            activeSection === 'governance' || activeSection === 'alliance' || allMountainsActive ||
            activeSection === 'watershed' || activeSection === 'ocean'
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: -30 }
          }
          transition={{ duration: 0.9, type: 'spring', bounce: 0.3 }}
        >
          {/* Cloud body - multiple overlapping circles */}
          <ellipse cx={CLOUD_X} cy={CLOUD_Y} rx={120} ry={55} fill="url(#cloudGrad)" />
          <ellipse cx={CLOUD_X - 55} cy={CLOUD_Y + 8} rx={70} ry={40} fill="#D4C4A0" />
          <ellipse cx={CLOUD_X + 55} cy={CLOUD_Y + 8} rx={70} ry={40} fill="#D4C4A0" />
          <ellipse cx={CLOUD_X - 20} cy={CLOUD_Y - 22} rx={55} ry={38} fill="#E8D9B5" />
          <ellipse cx={CLOUD_X + 25} cy={CLOUD_Y - 18} rx={50} ry={35} fill="#E8D9B5" />
          {/* Rain drop lines */}
          {activeSection === 'governance' && [-40, -20, 0, 20, 40].map((dx, i) => (
            <motion.line key={i}
              x1={CLOUD_X + dx} y1={CLOUD_Y + 40}
              x2={CLOUD_X + dx - 3} y2={CLOUD_Y + 60}
              stroke="rgba(180,210,240,0.6)" strokeWidth={1.5} strokeLinecap="round"
              initial={{ opacity: 0, scaleY: 0 }} animate={{ opacity: 1, scaleY: 1 }}
              transition={{ delay: i * 0.1 + 0.3, repeat: Infinity, repeatType: 'mirror', duration: 0.8 }}
            />
          ))}
        </motion.g>

        {/* ─── SOURCE LINE (sun → cloud) ─── */}
        <motion.line
          x1={SUN_X} y1={SUN_Y + 36}
          x2={CLOUD_X} y2={CLOUD_Y - 55}
          stroke="rgba(245,200,66,0.4)"
          strokeWidth={1.5}
          strokeDasharray="6 6"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={
            activeSection === 'governance' || activeSection === 'alliance' || allMountainsActive ||
            activeSection === 'watershed' || activeSection === 'ocean'
              ? { pathLength: 1, opacity: 1 }
              : { pathLength: 0, opacity: 0 }
          }
          transition={{ duration: 0.8 }}
        />

        {/* ─── SUN ─── */}
        <motion.g
          onClick={() => onElementClick(getLayer('source'))}
          style={{ cursor: 'pointer', x: springX, y: springY }}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: 'backOut' }}
        >
          {/* Sun glow */}
          {activeSection === 'source' && (
            <motion.circle
              cx={SUN_X} cy={SUN_Y} r={70}
              fill="rgba(245,200,66,0.08)"
              animate={{ r: [60, 80, 60] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
          )}
          {/* Sun rays */}
          {Array.from({ length: 12 }, (_, i) => {
            const angle = (i / 12) * Math.PI * 2 - Math.PI / 2;
            const r1 = 40;
            const r2 = 55;
            return (
              <motion.line key={i}
                x1={SUN_X + Math.cos(angle) * r1}
                y1={SUN_Y + Math.sin(angle) * r1}
                x2={SUN_X + Math.cos(angle) * r2}
                y2={SUN_Y + Math.sin(angle) * r2}
                stroke="#FFE566"
                strokeWidth={2}
                strokeLinecap="round"
                opacity={0.9}
                initial={{ opacity: 0 }}
                animate={activeSection === 'source' ? { opacity: [0.5, 1, 0.5] } : { opacity: 0.7 }}
                transition={{ duration: 2, delay: i * 0.1, repeat: activeSection === 'source' ? Infinity : 0 }}
              />
            );
          })}
          {/* Sun body */}
          <circle cx={SUN_X} cy={SUN_Y} r={32} fill="url(#sunGrad)" />
          {/* Highlight */}
          <ellipse cx={SUN_X - 8} cy={SUN_Y - 8} rx={10} ry={8} fill="rgba(255,255,200,0.25)" />
        </motion.g>

        {/* ─── OCEAN LABEL ─── */}
        {(activeSection === 'ocean') && (
          <motion.text
            x={VW / 2} y={OCEAN_TOP + 60}
            textAnchor="middle"
            fill="rgba(100,160,255,0.7)"
            fontSize={13}
            fontFamily="Cinzel, serif"
            letterSpacing="0.2em"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            OCEAN OF IMPACT
          </motion.text>
        )}

        {/* Ocean depth lines */}
        {(activeSection === 'ocean') && (
          <>
            {[OCEAN_TOP + 120, OCEAN_TOP + 160, OCEAN_TOP + 200].map((y, i) => (
              <motion.line key={i}
                x1={60} y1={y} x2={VW - 60} y2={y}
                stroke="rgba(50,100,180,0.25)" strokeWidth={1}
                strokeDasharray="20 15"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                transition={{ delay: i * 0.2 + 0.6 }}
              />
            ))}
            {/* Submarine outlines */}
            <motion.rect x={130} y={OCEAN_TOP + 105} width={120} height={22} rx={11}
              stroke="rgba(80,140,220,0.2)" strokeWidth={1} fill="none"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} />
            <motion.rect x={490} y={OCEAN_TOP + 148} width={120} height={22} rx={11}
              stroke="rgba(80,140,220,0.2)" strokeWidth={1} fill="none"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} />
          </>
        )}
      </svg>

      {/* Ocean shimmer canvas */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: '28%',
          pointerEvents: 'none',
        }}
      >
        <OceanShimmer active={activeSection === 'watershed' || activeSection === 'ocean'} />
      </div>
    </div>
  );
}
