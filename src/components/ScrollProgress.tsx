import { motion, useScroll, useTransform } from 'framer-motion';
import { layers } from '../data/content';
import type { LayerContent } from '../data/content';

interface Props {
  activeLayer: string | null;
  onLayerClick: (layer: LayerContent) => void;
}

export default function ScrollProgress({ activeLayer, onLayerClick }: Props) {
  const { scrollYProgress } = useScroll();
  const height = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  const navLayers = layers.filter(
    (l) => !['basin-amber', 'basin-violet'].includes(l.id),
  );

  return (
    <nav
      style={{
        position: 'fixed',
        right: '1.5rem',
        top: '50%',
        transform: 'translateY(-50%)',
        zIndex: 50,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 0,
      }}
    >
      {/* Track */}
      <div
        style={{
          position: 'relative',
          width: 2,
          height: navLayers.length * 40,
          background: 'rgba(255,255,255,0.1)',
          borderRadius: 1,
        }}
      >
        <motion.div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height,
            background: 'rgba(255,255,255,0.4)',
            borderRadius: 1,
            originY: 0,
          }}
        />
      </div>

      {/* Dots */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          display: 'flex',
          flexDirection: 'column',
          gap: 0,
        }}
      >
        {navLayers.map((layer) => {
          const isActive = activeLayer === layer.id;
          return (
            <button
              key={layer.id}
              title={layer.scrollLabel}
              onClick={() => onLayerClick(layer)}
              style={{
                width: 40,
                height: 40,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: 0,
              }}
            >
              <motion.div
                animate={{
                  scale: isActive ? 1.4 : 1,
                  boxShadow: isActive
                    ? `0 0 10px ${layer.color}, 0 0 20px ${layer.glowColor}`
                    : 'none',
                }}
                transition={{ duration: 0.3 }}
                style={{
                  width: isActive ? 10 : 6,
                  height: isActive ? 10 : 6,
                  borderRadius: '50%',
                  background: isActive ? layer.color : 'rgba(255,255,255,0.35)',
                  transition: 'width 0.3s, height 0.3s, background 0.3s',
                }}
              />
            </button>
          );
        })}
      </div>
    </nav>
  );
}
