import { useState, useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import StarField from './components/StarField';
import EcologyDiagram from './components/EcologyDiagram';
import DrawerPanel from './components/DrawerPanel';
import { layers } from './data/content';
import type { LayerContent } from './data/content';

interface SectionProps {
  id: string;
  label: string;
  color: string;
  children: React.ReactNode;
  onVisible: (id: string) => void;
}

function Section({ id, label, color, children, onVisible }: SectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { margin: '-45% 0px -45% 0px' });

  useEffect(() => {
    if (isInView) onVisible(id);
  }, [isInView, id, onVisible]);

  return (
    <section
      id={id}
      ref={ref}
      style={{
        minHeight: '100svh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '6rem 2rem',
        position: 'relative',
        zIndex: 10,
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        style={{
          maxWidth: 480,
          width: '100%',
        }}
      >
        <div
          style={{
            fontSize: 11,
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            color: color,
            fontFamily: "'Lato', sans-serif",
            marginBottom: '0.75rem',
            opacity: 0.85,
          }}
        >
          {label}
        </div>
        {children}
      </motion.div>
    </section>
  );
}

interface ContentBlockProps {
  title: string;
  subtitle: string;
  teaser: string;
  color: string;
  glowColor: string;
  onReadMore: () => void;
  active: boolean;
}

function ContentBlock({ title, subtitle, teaser, color, glowColor, onReadMore, active }: ContentBlockProps) {
  return (
    <div>
      <h2
        style={{
          fontFamily: "'Cinzel', serif",
          fontSize: 'clamp(1.4rem, 4vw, 2.2rem)',
          fontWeight: 700,
          color: color,
          margin: '0 0 0.5rem',
          lineHeight: 1.2,
          textShadow: active ? `0 0 30px ${glowColor}` : 'none',
          transition: 'text-shadow 0.5s',
        }}
      >
        {title}
      </h2>
      <p
        style={{
          fontFamily: "'Lato', sans-serif",
          fontSize: '0.8rem',
          color: 'rgba(180, 200, 230, 0.6)',
          letterSpacing: '0.08em',
          margin: '0 0 1rem',
          fontStyle: 'italic',
        }}
      >
        {subtitle}
      </p>
      <p
        style={{
          fontFamily: "'Lato', sans-serif",
          fontSize: '0.95rem',
          lineHeight: 1.75,
          color: 'rgba(200, 220, 255, 0.78)',
          margin: '0 0 1.5rem',
        }}
      >
        {teaser}
      </p>
      <button
        onClick={onReadMore}
        style={{
          background: 'none',
          border: `1px solid ${color}55`,
          borderRadius: 3,
          color: color,
          fontFamily: "'Lato', sans-serif",
          fontSize: '0.75rem',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          padding: '0.5rem 1.25rem',
          cursor: 'pointer',
          transition: 'all 0.25s',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.background = `${color}22`;
          e.currentTarget.style.borderColor = color;
        }}
        onMouseLeave={e => {
          e.currentTarget.style.background = 'none';
          e.currentTarget.style.borderColor = `${color}55`;
        }}
      >
        Read More →
      </button>
    </div>
  );
}

// Compact basin row for the three mountains section
function BasinRow({ onLayerClick, activeSection }: {
  onLayerClick: (l: LayerContent) => void;
  activeSection: string | null;
}) {
  const basinLayers = layers.filter(l => l.id.startsWith('basin-'));
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem', maxWidth: 480, width: '100%' }}>
      <div style={{
        fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase',
        color: 'rgba(180,200,230,0.6)', fontFamily: "'Lato', sans-serif",
      }}>
        Las Cuencas — Mountain Basins
      </div>
      {basinLayers.map((layer) => {
        const isActive = activeSection === layer.id;
        return (
          <motion.div
            key={layer.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: basinLayers.indexOf(layer) * 0.15 }}
          >
            <ContentBlock
              title={layer.title}
              subtitle={layer.subtitle}
              teaser={layer.body[0].slice(0, 180) + '…'}
              color={layer.color}
              glowColor={layer.glowColor}
              onReadMore={() => onLayerClick(layer)}
              active={isActive}
            />
          </motion.div>
        );
      })}
    </div>
  );
}

// Basin section - proper component with its own useRef/useInView
function BasinSection({ onLayerClick, activeSection, onVisible }: {
  onLayerClick: (l: LayerContent) => void;
  activeSection: string | null;
  onVisible: (id: string) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { margin: '-35% 0px -35% 0px' });

  useEffect(() => {
    if (isInView) onVisible('basin-green');
  }, [isInView, onVisible]);

  return (
    <div ref={ref} id="basin-green">
      <section
        style={{
          minHeight: '100svh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-start',
          padding: '6rem 2rem',
          position: 'relative',
          zIndex: 10,
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.7 }}
        >
          <BasinRow onLayerClick={onLayerClick} activeSection={activeSection} />
        </motion.div>
      </section>
    </div>
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useState<string | null>('source');
  const [drawerContent, setDrawerContent] = useState<LayerContent | null>(null);

  const handleVisible = (id: string) => setActiveSection(id);
  const handleLayerClick = (layer: LayerContent) => setDrawerContent(layer);
  const handleClose = () => setDrawerContent(null);

  const getLayer = (id: string) => layers.find(l => l.id === id)!;

  const basinVisible = activeSection === 'basin-amber' || activeSection === 'basin-green' || activeSection === 'basin-violet';

  return (
    <div style={{ position: 'relative', background: '#030b1e', minHeight: '100svh' }}>
      <StarField />

      {/* ── STICKY DIAGRAM ── */}
      <div
        style={{
          position: 'sticky',
          top: 0,
          height: '100svh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-end',
          paddingRight: '3vw',
          zIndex: 2,
          pointerEvents: 'none',
        }}
      >
        <div style={{ pointerEvents: 'auto', width: 'min(50vw, 560px)' }}>
          <EcologyDiagram
            activeSection={activeSection}
            onElementClick={handleLayerClick}
            layers={layers}
          />
        </div>
      </div>

      {/* ── SCROLL SECTIONS ── */}
      <div
        style={{
          position: 'relative',
          zIndex: 5,
          marginTop: '-100svh',
          paddingLeft: '5vw',
        }}
      >
        {/* HERO */}
        <section
          style={{
            minHeight: '100svh',
            display: 'flex',
            alignItems: 'center',
            padding: '0 2rem',
            position: 'relative',
            zIndex: 10,
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            style={{ maxWidth: 480 }}
          >
            <motion.div
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 4, repeat: Infinity }}
              style={{
                fontSize: 10,
                letterSpacing: '0.4em',
                textTransform: 'uppercase',
                color: 'rgba(245, 200, 66, 0.7)',
                fontFamily: "'Lato', sans-serif",
                marginBottom: '1rem',
              }}
            >
              Sierra Nevada de Santa Marta · Colombia
            </motion.div>
            <h1
              style={{
                fontFamily: "'Cinzel', serif",
                fontSize: 'clamp(2rem, 6vw, 3.5rem)',
                fontWeight: 900,
                color: '#fff',
                margin: '0 0 0.5rem',
                lineHeight: 1.1,
                textShadow: '0 0 60px rgba(100,150,255,0.3)',
              }}
            >
              Ecology<br />of Change
            </h1>
            <div
              style={{
                fontFamily: "'Cinzel', serif",
                fontSize: 'clamp(0.9rem, 2vw, 1.1rem)',
                color: 'rgba(180, 200, 230, 0.6)',
                letterSpacing: '0.15em',
                marginBottom: '1.5rem',
              }}
            >
              Bioregion<span style={{ color: '#F5C842' }}>0</span>
            </div>
            <p
              style={{
                fontFamily: "'Lato', sans-serif",
                fontSize: '0.95rem',
                lineHeight: 1.8,
                color: 'rgba(200, 220, 255, 0.65)',
                maxWidth: 380,
                margin: '0 0 2rem',
              }}
            >
              A living map of regenerative forces — from the cosmic source above to the ocean of impact below. Scroll to explore each layer of transformation.
            </p>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{
                fontSize: 12,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'rgba(180,200,230,0.4)',
                fontFamily: "'Lato', sans-serif",
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <span>↓</span> Scroll to explore
            </motion.div>
          </motion.div>
        </section>

        {/* SOURCE */}
        <Section id="source" label="I — La Fuente" color="#F5C842" onVisible={handleVisible}>
          <ContentBlock
            title={getLayer('source').title}
            subtitle={getLayer('source').subtitle}
            teaser={getLayer('source').body[0].slice(0, 200) + '…'}
            color="#F5C842"
            glowColor="rgba(245,200,66,0.4)"
            onReadMore={() => handleLayerClick(getLayer('source'))}
            active={activeSection === 'source'}
          />
        </Section>

        {/* GOVERNANCE */}
        <Section id="governance" label="II — La Gobernanza" color="#D4C4A0" onVisible={handleVisible}>
          <ContentBlock
            title={getLayer('governance').title}
            subtitle={getLayer('governance').subtitle}
            teaser={getLayer('governance').body[0].slice(0, 200) + '…'}
            color="#D4C4A0"
            glowColor="rgba(212,196,160,0.4)"
            onReadMore={() => handleLayerClick(getLayer('governance'))}
            active={activeSection === 'governance'}
          />
        </Section>

        {/* ALLIANCE */}
        <Section id="alliance" label="III — Las Alianzas" color="#8BB8D4" onVisible={handleVisible}>
          <ContentBlock
            title={getLayer('alliance').title}
            subtitle={getLayer('alliance').subtitle}
            teaser={getLayer('alliance').body[0].slice(0, 200) + '…'}
            color="#8BB8D4"
            glowColor="rgba(139,184,212,0.4)"
            onReadMore={() => handleLayerClick(getLayer('alliance'))}
            active={activeSection === 'alliance'}
          />
        </Section>

        {/* MOUNTAIN BASINS */}
        <BasinSection
          onLayerClick={handleLayerClick}
          activeSection={activeSection}
          onVisible={handleVisible}
        />

        {/* WATERSHED */}
        <Section id="watershed" label="V — Las Cuencas" color="#4A90D9" onVisible={handleVisible}>
          <ContentBlock
            title={getLayer('watershed').title}
            subtitle={getLayer('watershed').subtitle}
            teaser={getLayer('watershed').body[0].slice(0, 200) + '…'}
            color="#4A90D9"
            glowColor="rgba(74,144,217,0.4)"
            onReadMore={() => handleLayerClick(getLayer('watershed'))}
            active={activeSection === 'watershed'}
          />
        </Section>

        {/* OCEAN */}
        <Section id="ocean" label="VI — El Océano de Impacto" color="#5B9BD5" onVisible={handleVisible}>
          <ContentBlock
            title={getLayer('ocean').title}
            subtitle={getLayer('ocean').subtitle}
            teaser={getLayer('ocean').body[0].slice(0, 200) + '…'}
            color="#5B9BD5"
            glowColor="rgba(91,155,213,0.4)"
            onReadMore={() => handleLayerClick(getLayer('ocean'))}
            active={activeSection === 'ocean'}
          />
        </Section>

        {/* FOOTER */}
        <footer
          style={{
            minHeight: '40svh',
            display: 'flex',
            alignItems: 'center',
            padding: '4rem 2rem',
            borderTop: '1px solid rgba(255,255,255,0.06)',
            position: 'relative',
            zIndex: 10,
          }}
        >
          <div style={{ maxWidth: 480 }}>
            <div
              style={{
                fontFamily: "'Cinzel', serif",
                fontSize: 'clamp(1rem, 3vw, 1.5rem)',
                color: 'rgba(200,220,255,0.5)',
                marginBottom: '0.75rem',
              }}
            >
              Bioregion<span style={{ color: '#F5C842' }}>0</span>
            </div>
            <p
              style={{
                fontFamily: "'Lato', sans-serif",
                fontSize: '0.8rem',
                color: 'rgba(180,200,230,0.35)',
                lineHeight: 1.7,
                margin: 0,
                maxWidth: 340,
              }}
            >
              A regenerative initiative centered on the Sierra Nevada de Santa Marta, Colombia. Weaving indigenous wisdom, systems thinking, and ecological restoration into a living bioregion economy.
            </p>
          </div>
        </footer>
      </div>

      {/* ── SCROLL NAV DOTS ── */}
      <nav
        style={{
          position: 'fixed',
          right: '1.25rem',
          top: '50%',
          transform: 'translateY(-50%)',
          zIndex: 50,
          display: 'flex',
          flexDirection: 'column',
          gap: '0.6rem',
          alignItems: 'center',
        }}
      >
        {layers.filter(l => !['basin-amber', 'basin-violet'].includes(l.id)).map((layer) => {
          const isActive = activeSection === layer.id ||
            (layer.id === 'basin-green' && basinVisible);
          return (
            <button
              key={layer.id}
              title={layer.scrollLabel}
              onClick={() => {
                const el = document.getElementById(layer.id);
                el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }}
              style={{
                width: 32,
                height: 32,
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
                  scale: isActive ? 1.3 : 1,
                  background: isActive ? layer.color : 'rgba(255,255,255,0.25)',
                  boxShadow: isActive ? `0 0 8px ${layer.color}` : 'none',
                }}
                transition={{ duration: 0.3 }}
                style={{
                  width: isActive ? 9 : 6,
                  height: isActive ? 9 : 6,
                  borderRadius: '50%',
                  background: isActive ? layer.color : 'rgba(255,255,255,0.25)',
                }}
              />
            </button>
          );
        })}
      </nav>

      {/* ── DRAWER ── */}
      <DrawerPanel content={drawerContent} onClose={handleClose} />
    </div>
  );
}
