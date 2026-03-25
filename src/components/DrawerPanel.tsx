import { motion, AnimatePresence } from 'framer-motion';
import type { LayerContent } from '../data/content';

interface Props {
  content: LayerContent | null;
  onClose: () => void;
}

export default function DrawerPanel({ content, onClose }: Props) {
  return (
    <AnimatePresence>
      {content && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0, 0, 20, 0.6)',
              zIndex: 100,
              backdropFilter: 'blur(2px)',
            }}
          />

          {/* Drawer */}
          <motion.aside
            key="drawer"
            initial={{ x: '100%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0 }}
            transition={{ type: 'spring', damping: 28, stiffness: 200 }}
            style={{
              position: 'fixed',
              top: 0,
              right: 0,
              width: 'min(520px, 100vw)',
              height: '100dvh',
              background: 'linear-gradient(160deg, #0a0f2e 0%, #071428 60%, #060d1f 100%)',
              borderLeft: `1px solid ${content.color}33`,
              zIndex: 101,
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {/* Color accent bar */}
            <div
              style={{
                height: 3,
                background: `linear-gradient(90deg, transparent, ${content.color}, transparent)`,
                flexShrink: 0,
              }}
            />

            {/* Header */}
            <div
              style={{
                padding: '2rem 2rem 1.5rem',
                borderBottom: `1px solid ${content.color}22`,
                flexShrink: 0,
              }}
            >
              <button
                onClick={onClose}
                aria-label="Close panel"
                style={{
                  background: 'none',
                  border: `1px solid ${content.color}44`,
                  color: content.color,
                  cursor: 'pointer',
                  borderRadius: 4,
                  padding: '4px 12px',
                  fontFamily: "'Lato', sans-serif",
                  fontSize: 12,
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  marginBottom: '1.25rem',
                  display: 'block',
                  transition: 'background 0.2s',
                }}
                onMouseEnter={e => (e.currentTarget.style.background = `${content.color}22`)}
                onMouseLeave={e => (e.currentTarget.style.background = 'none')}
              >
                ← Close
              </button>

              <div
                style={{
                  fontSize: 36,
                  marginBottom: '0.5rem',
                  filter: `drop-shadow(0 0 12px ${content.color})`,
                }}
              >
                {content.icon}
              </div>

              <h2
                style={{
                  fontFamily: "'Cinzel', serif",
                  fontSize: 'clamp(1.1rem, 3vw, 1.5rem)',
                  fontWeight: 700,
                  color: content.color,
                  margin: '0 0 0.4rem',
                  lineHeight: 1.2,
                  textShadow: `0 0 20px ${content.glowColor}`,
                }}
              >
                {content.title}
              </h2>

              <p
                style={{
                  fontFamily: "'Lato', sans-serif",
                  fontSize: '0.85rem',
                  color: 'rgba(180, 200, 230, 0.7)',
                  letterSpacing: '0.08em',
                  margin: 0,
                  fontStyle: 'italic',
                }}
              >
                {content.subtitle}
              </p>
            </div>

            {/* Body */}
            <div
              style={{
                padding: '1.75rem 2rem 3rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.25rem',
                flex: 1,
              }}
            >
              {content.body.map((paragraph, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.12, duration: 0.5 }}
                  style={{
                    fontFamily: "'Lato', sans-serif",
                    fontSize: '0.95rem',
                    lineHeight: 1.8,
                    color: 'rgba(200, 220, 255, 0.85)',
                    margin: 0,
                  }}
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            {/* Bottom glow */}
            <div
              style={{
                position: 'sticky',
                bottom: 0,
                height: 80,
                background: `linear-gradient(to top, #060d1f, transparent)`,
                pointerEvents: 'none',
                flexShrink: 0,
              }}
            />
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
