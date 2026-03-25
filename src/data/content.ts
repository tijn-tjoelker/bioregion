export interface LayerContent {
  id: string;
  title: string;
  subtitle: string;
  body: string[];
  color: string;
  glowColor: string;
  icon: string;
  scrollLabel: string;
}

export const layers: LayerContent[] = [
  {
    id: 'source',
    title: 'La Fuente — Source',
    subtitle: 'The Cosmic Origin of All Regeneration',
    body: [
      'The sun represents the primordial source — Aluna, the Great Mother\'s cosmic intelligence that animates all life in the Sierra Nevada de Santa Marta. For the Kogi, Arhuaco, and Wiwa peoples, the sun is not merely a star but the living expression of the universe\'s creative will.',
      'Bioregion0 begins here: with the recognition that all regenerative action flows from a deeper intelligence — one that predates human institutions and lives within the mountain itself. This is the foundational energy that powers every initiative, every alliance, every transformation.',
      'Energy descends from Source through invisible channels — the dashed line of potential — feeding the clouds of governance, the rivers of alliance, the roots of community. Without attending to Source, all human effort remains mechanical. With it, it becomes sacred.',
    ],
    color: '#F5C842',
    glowColor: 'rgba(245, 200, 66, 0.4)',
    icon: '☀',
    scrollLabel: 'Source',
  },
  {
    id: 'governance',
    title: 'La Gobernanza — Governance',
    subtitle: 'The Cloud that Gathers and Distributes Wisdom',
    body: [
      'The cloud is governance: the collective intelligence that gathers wisdom from the Source above and distributes it as nourishing rain below. Like a cloud, governance is not fixed — it forms, moves, and dissolves in response to the living needs of the territory.',
      'Bioregion0 practices polycentric governance — weaving together indigenous law (Derecho Mayor), bioregional commons governance, regenerative economics, and living systems design. No single center holds all authority. Instead, decision-making flows where it is needed.',
      'The Spiritual Authorities of the Sierra Nevada serve as the moral compass of the bioregion — their warnings about ecological tipping points carry the weight of millennia of observation. The governance structures of Bioregion0 are designed to listen to this ancient signal and translate it into contemporary action.',
    ],
    color: '#D4C4A0',
    glowColor: 'rgba(212, 196, 160, 0.4)',
    icon: '☁',
    scrollLabel: 'Governance',
  },
  {
    id: 'alliance',
    title: 'Las Alianzas — Alliance',
    subtitle: 'Wind Currents Carrying Seeds of Change',
    body: [
      'The birds and wind patterns represent the alliances in motion — networks of change-makers, funders, researchers, communities, and institutions that carry the seeds of regeneration across the bioregion and beyond.',
      'Alliance in the context of Bioregion0 is not transactional partnership but resonant affiliation: organizations and individuals drawn together by shared values, complementary gifts, and mutual commitment to the living territory. These alliances are the invisible infrastructure of systemic change.',
      'Current alliances include: the Tairona Heritage Trust, the Global EverGreening Alliance, the Bioregional Learning Centre network, Commonland Foundation, and a growing constellation of Colombian civil society organizations working at the intersection of conservation, culture, and livelihood.',
    ],
    color: '#8BB8D4',
    glowColor: 'rgba(139, 184, 212, 0.4)',
    icon: '~',
    scrollLabel: 'Alliance',
  },
  {
    id: 'basin-amber',
    title: 'Cuenca del Río Gaira',
    subtitle: 'The Urban Transition — Amber Basin',
    body: [
      'The amber mountain represents the Cuenca del Río Gaira — the western basin that bridges the sacred mountain with the growing city of Santa Marta. This is the zone of urban transition, where traditional land stewardship meets contemporary development pressures.',
      'The Gaira basin faces intense pressure from urban expansion, agricultural intensification, and water scarcity. Bioregion0 works here through urban-rural dialogue, agroforestry corridors, and the restoration of riparian ecosystems that provide clean water to hundreds of thousands of urban residents.',
      'Key initiatives: the Gaira Watershed Stewardship Council, the City-Mountain Water Compact, urban food forest development in the peri-urban interface, and indigenous-led environmental education programs connecting Santa Marta\'s youth to the living mountain above.',
    ],
    color: '#C8892A',
    glowColor: 'rgba(200, 137, 42, 0.5)',
    icon: '▲',
    scrollLabel: 'Gaira Basin',
  },
  {
    id: 'basin-green',
    title: 'La Sierra Nevada de Santa Marta',
    subtitle: 'The Sacred Mountain — Heart of the Bioregion',
    body: [
      'The great green mountain at the center is the Sierra Nevada de Santa Marta herself — the highest coastal mountain on Earth, rising from sea level to 5,775 meters within a mere 42 kilometers. An island of ancient life in a sea of transformation.',
      'The Sierra Nevada is home to the four indigenous nations who have stewarded this mountain since the beginning: the Kogi, Arhuaco (Iku), Wiwa, and Kankuamo. Their cosmological understanding of the mountain as the Heart of the World — Gonawindúa — is not metaphor but ecological reality. The Sierra regulates the hydrology of the entire northern coast of Colombia.',
      'Bioregion0 operates in deep reciprocity with the spiritual authorities of the Sierra — the Mamos and Sagas — whose knowledge of the mountain\'s living systems represents an irreplaceable archive of ecological intelligence accumulated over millennia. This mountain is the source, the sanctuary, and the signal.',
    ],
    color: '#2E7D32',
    glowColor: 'rgba(46, 125, 50, 0.5)',
    icon: '▲',
    scrollLabel: 'Sierra Nevada',
  },
  {
    id: 'basin-violet',
    title: 'Cuenca del Río Córdoba',
    subtitle: 'The Marine Gateway — Violet Basin',
    body: [
      'The violet mountain represents the Cuenca del Río Córdoba — the eastern basin that carries the mountain\'s waters to the Caribbean Sea. This is the gateway between terrestrial and marine ecosystems, where freshwater meets saltwater in a cascade of biodiversity.',
      'The Córdoba basin contains critical estuarine ecosystems — mangroves, seagrass meadows, and coral reefs — that depend on healthy freshwater flows from the mountain above. Decades of deforestation and agricultural runoff have degraded this vital connection. Bioregion0 works to restore the continuity of flow.',
      'Key initiatives: mangrove restoration in the Ciénaga Grande de Santa Marta, the Córdoba River Restoration Compact, blue carbon measurement and finance, indigenous-led monitoring of marine biodiversity, and the creation of a coastal bioregional corridor linking terrestrial and marine protected areas.',
    ],
    color: '#7B2D8B',
    glowColor: 'rgba(123, 45, 139, 0.5)',
    icon: '▲',
    scrollLabel: 'Córdoba Basin',
  },
  {
    id: 'watershed',
    title: 'Las Cuencas — Watershed',
    subtitle: 'The Underground Flow That Unites All Life',
    body: [
      'The dashed roots descending from mountain to ocean represent the watershed: the hydrological network that connects every drop of rain, every spring, every river to the living sea. In the Sierra Nevada, 36 river basins originate from the glacial peaks and flow outward in all directions — the mountain truly is the Heart that pumps water to the body of the coast.',
      'Bioregion0 understands the watershed as the primary unit of governance and restoration. Political boundaries are meaningless to water. A fish, a frog, a farmer — all are watershed beings, their lives shaped by the flow that connects mountain to coast.',
      'The Watershed Restoration Program maps traditional indigenous water management sites (pagamentos — sacred offerings to restore hydrological balance) alongside scientific hydrological monitoring. This integration of knowledge systems creates a living dashboard of the bioregion\'s health that honors both modern science and ancient wisdom.',
    ],
    color: '#4A90D9',
    glowColor: 'rgba(74, 144, 217, 0.4)',
    icon: '↓',
    scrollLabel: 'Watershed',
  },
  {
    id: 'ocean',
    title: 'El Océano de Impacto — Ocean of Impact',
    subtitle: 'Where the River Meets the Sea of Global Change',
    body: [
      'The deep cobalt ocean at the base represents the ultimate horizon of impact: the systemic transformation that ripples outward from the Sierra Nevada de Santa Marta to become a model for bioregional regeneration globally. What is demonstrated here — in this specific, sacred, irreplaceable place — becomes possible everywhere.',
      'The Ocean of Impact is not abstract. It is measured in concrete outcomes: hectares of land restored, liters of clean water flowing, tons of carbon sequestered, species populations rebounding, indigenous languages preserved, young people finding purpose in living economies, and communities developing the resilience to navigate an uncertain future with dignity.',
      'Bioregion0\'s theory of change holds that demonstrating a fully functioning regenerative bioregion economy, rooted in indigenous wisdom and modern systems thinking, creates a proof of concept that can catalyze similar initiatives across the tropics — the biodiversity heartland of the planet. The river joins the ocean, and the ocean rises.',
    ],
    color: '#1A3A6B',
    glowColor: 'rgba(26, 58, 107, 0.6)',
    icon: '≈',
    scrollLabel: 'Ocean of Impact',
  },
];

export type LayerContentId = typeof layers[number]['id'];
