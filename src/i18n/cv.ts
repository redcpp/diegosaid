/**
 * The CV page's content in both languages. The two halves have the same
 * shape and the same order, entry for entry, so an edit to one shows where the
 * other needs it. Organization names, publication titles and program names
 * stay as they are officially written.
 */

// Type-only: the tests load this file under Node, which cannot resolve '@/'.
import type { Lang } from '@/i18n';

/** Ironman and Ironman 70.3 results, compiled by CoachCox from the official ones. */
export const IRONMAN = 'https://www.coachcox.co.uk/imstats/athlete/1189560/';

/** Contest rating and solved problems. Where the competitive programming lives now. */
export const LEETCODE = 'https://leetcode.com/u/redcpp/';

// Public verification page: anyone can confirm the credential without asking Diego.
const HBS_CORE = 'https://online.hbs.edu/verify-certificate?dvid=Z2EFLPBY';

interface Entry {
  years: string;
  title: string;
  org: string;
  /** One result per line. Short enough to scan; the essays carry the detail. */
  bullets: string[];
}

interface Degree {
  years: string;
  title: string;
  org: string;
  description: string;
}

interface Project {
  title: string;
  description: string;
  /** Intrinsic size, so the page reserves the space before the image loads. */
  image: { src: string; width: number; height: number } | null;
  link: string;
  /** A second home or live demo for the same work, shown after the main link. */
  archive?: string;
}

interface CV {
  meta: { title: string; description: string };
  role: string;
  headings: {
    about: string;
    experience: string;
    openSource: string;
    publications: string;
    education: string;
    honors: string;
    sport: string;
    skills: string;
  };
  about: string;
  experience: Entry[];
  projects: Project[];
  screenshotAlt: (title: string) => string;
  publications: { ref: string; citation: string; href: string }[];
  education: Degree[];
  /** Newest first. `href` links the entry to where it can be verified. */
  honors: { text: string; href?: string }[];
  /** Endurance results, kept apart from the honors. Same shape, newest first. */
  sport: { text: string; href?: string }[];
  skills: { title: string; items: string }[];
  spokenLanguages: string;
}

// The reference marker is split out so it can set in mono and in the citation
// colour, the way a paper's \cite renders under hyperref, and it links to the
// work the way a \cite does. Citations are the published titles, so both
// languages share them. A site path (/blog/...) is localized where it renders;
// the ADRs and the litepaper link to their annotated posts.
const PUBLICATIONS = [
  {
    ref: '[1]',
    citation:
      'Diego Said Anaya-Mancilla. "Hurwitz-4D Quaternion Lattice Physical KV-Cache Compression at Exact 2.500 Bits per Element." <em>Preprint</em>, Zenodo, Dec 2026.',
    href: 'https://doi.org/10.5281/zenodo.25843964',
  },
  {
    ref: '[2]',
    citation:
      'Diego Said Anaya-Mancilla. "Audited Symbolic and Number-Theoretic Algorithms under the H₀ Completeness Hypothesis of constantterm/gln." <em>Preprint</em>, Zenodo, Dec 2026.',
    href: 'https://doi.org/10.5281/zenodo.25843962',
  },
  {
    ref: '[3]',
    citation:
      'R. Ossio, O. I. Garcia-Salinas, Diego Said Anaya-Mancilla et al. "VCF/Plotein: visualization and prioritization of genomic variants from human exome sequencing projects." <em>Bioinformatics</em>, Oxford Academic, 2019.',
    href: 'https://doi.org/10.1093/bioinformatics/btz458',
  },
  {
    ref: '[4]',
    citation:
      'Diego Anaya et al. "ADR-47: The Case Against PACT xUSD Launch." xBacked DAO, 2022.',
    href: '/blog/adr47/',
  },
  {
    ref: '[5]',
    citation: 'Diego Anaya et al. "ADR-46: Vault Looping." xBacked DAO, 2022.',
    href: '/blog/adr46/',
  },
  {
    ref: '[6]',
    citation: 'Diego Anaya et al. "xBacked Litepaper v2.0." xBacked DAO, 2022.',
    href: '/blog/xbacked-litepaper/',
  },
];

export const CV: Record<Lang, CV> = {
  en: {
    meta: {
      title: 'CV — Diego Anaya',
      description:
        'CV of Diego Anaya: AI systems and software engineering inside businesses. Experience, open source, publications, education, and skills.',
    },
    role: 'AI systems and software engineering inside businesses',
    headings: {
      about: 'Summary',
      experience: 'Experience',
      openSource: 'Open source',
      publications: 'Publications',
      education: 'Education',
      honors: 'Honors & certifications',
      sport: 'Sport',
      skills: 'Technical competencies',
    },
    about:
      'Software engineer and AI systems builder with 7 years in production engineering (Oracle Cloud, US healthcare platforms, DeFi protocols, and clinical genomics) alongside operating my own companies. I work as a forward-deployed engineer: I sit with the people running the operation, build agents, integrations, and custom software on top of the tools they already use, and stay until it works. Co-founder of Mundo Cognitivo, CTO of CAM Grupo, broker at Century 21 CAM Grupo, and Vice President of AI at CANACO SERVYTUR Puerto Vallarta. Completing an M.S. in Computer Science at CU Boulder.',
    experience: [
      {
        years: 'Nov 2026 – present',
        title: 'Vice President of Artificial Intelligence',
        org: 'CANACO SERVYTUR Puerto Vallarta',
        bullets: [
          'Building the chamber’s operating system: member registry, prospect CRM, card, OXXO and SPEI payments, invoicing, and a WhatsApp agent.',
          'Shipped canacopv.org with 159 pages, a directory of 136 member businesses, events, and a blog.',
          'Produced over a thousand pages of analysis, including the chamber’s 347-page institutional book and the growth plan to reach 800 members.',
          'Designed member programs (Vitrina, Pregúntale, and Pide) and a 159-file brand kit.',
        ],
      },
      {
        years: 'Jun 2026 – present',
        title: 'Co-founder',
        org: 'Mundo Cognitivo',
        bullets: [
          'AI, integration, and custom software firm building inside each client’s operation.',
          'For a restaurant brand with 178K followers and 7 locations: Soft Restaurant integration, nightly Meta Ads automation with per-location budget control, a page per location, and local SEO. In two locations daily clicks grew from 251 to 760 on lower spend.',
          'For a real estate brokerage: website and a 48-tool connector to operate the business from Claude, plus CRM, alerts, and ad tracking.',
          'Built a proposal engine that reads a prospect’s website and generates a tailored page with a demo assistant and value calculator (650+ proposals generated), plus Aprende, a 37-lesson Spanish course and final exam aligned with Claude Associate.',
        ],
      },
      {
        years: 'Aug 2025 – present',
        title: 'Owner and broker',
        org: 'Century 21 CAM Grupo',
        bullets: [
          'Turned the brokerage into an agentic-first office with an in-house CRM, AI agents, and a WhatsApp concierge that qualifies leads, books visits, and calculates down payments and monthly installments.',
          'Routed 9 email inboxes to Telegram in 12 to 18 seconds with owner assignment, an automatic reassignment clock, and daily 8:00 and 19:00 reports.',
          'Built an in-house social media publisher (16 accounts across 5 brands) and software operating the franchise’s 21 Online portal (1,942 routes) without manual entry; the system is now offered to other brokerages.',
          'Automated regulated (NOM-247) real estate contracts using document templates and MCP servers over the Claude API, cutting drafting from days to under an hour.',
          'Run a private on-premise LLM inference server (Apple Silicon, MLX, Tailscale) and an MLS market-intelligence pipeline (Python, pandas, PostgreSQL) so confidential client data never leaves the firm’s network.',
        ],
      },
      {
        years: '2020 – present',
        title: 'Chief Technology Officer (CTO)',
        org: 'CAM Grupo',
        bullets: [
          'Technology architecture for a real estate developer in Riviera Nayarit and Bahía de Banderas.',
          'Floor-plan-accurate render factory: 3D models built directly from CAD drawings with Blender and AI to centimeter precision, saving hundreds of thousands of pesos in outsourced rendering.',
          'Six production websites on Cloudflare (Del Lago, Cumbres de Mita, Kumo Living, Higuera Residence, Malawi, and camgrupo.com) with analytics, SEO, and an hourly form monitor.',
          'Bilingual broker kits in two editions and an interactive 157-lot site plan for Cumbres de Mita: banners, brochures, reels, and websites compile from a single source with one command, with no monthly SaaS rent.',
        ],
      },
      {
        years: '2021 – 2023',
        title: 'Full stack developer (contractor)',
        org: 'Augusto Digital',
        bullets: [
          'Decentracare: took over the MVP of a healthcare staffing platform and owned it for two years (React, Python/Flask, PostgreSQL, AWS); the network grew to 350+ clinicians.',
          'ADHD Online: built and maintained the core assessment flow and patient dashboard in Vue.js, and fixed long-standing production bugs.',
          'Worked async with a US team across a multi-year engagement: scoped tickets, shipped weekly, owned deploys and production support.',
        ],
      },
      {
        years: '2021 – 2022',
        title: 'Core developer',
        org: 'xBacked DAO',
        bullets: [
          'Built the web app and wallet connection for xUSD, a collateralized stablecoin on Algorand.',
          'Co-authored the Litepaper v2.0 and the design documents ADR-46 and ADR-47; ADR-47 stopped a launch that would have diluted the collateral.',
          'Published crypto tutorials and two open-source samples featured on the Algorand Developer Portal.',
        ],
      },
      {
        years: '2019 – 2021',
        title: 'Software developer II',
        org: 'Oracle — Big Data Service (OCI)',
        bullets: [
          'Automated reimaging validation for the Oracle Big Data Appliance across all supported server hardware, cutting each release’s validation cycle from 1–2 weeks of manual installs to about 2 days, unattended.',
          'Built OCI image pipelines to migrate on-premise Big Data applications to the cloud (Python REST services, Docker, TeamCity, Artifactory).',
          'Global on-call rotation for Severity-1 incidents; root-cause analysis on enterprise production outages.',
        ],
      },
      {
        years: '2018',
        title: 'Software engineer intern',
        org: 'LIIGH — Cancer Genomics Lab',
        bullets: [
          'Designed and built VCF/Plotein (Vue.js, Node.js) for the clinical interpretation of genomic variants from exome sequencing; co-author of the resulting Bioinformatics paper (2019) with UNAM and Cambridge.',
        ],
      },
    ],
    projects: [
      {
        title: 'Hurwitz-4D KV-Cache',
        description:
          'Zero-calibration, byte-exact 2.500 bits/element (6.40× vs. FP16) physical KV-cache compression using the 4D Hurwitz quaternion lattice and Walsh-Hadamard mixing. Audited across four real LLMs with 167 formal tests and a live Hugging Face space.',
        image: null,
        link: 'https://github.com/redcpp/hurwitz-kv-chargedbits',
        archive: 'https://huggingface.co/spaces/redcpp/hurwitz-kv-chargedbits',
      },
      {
        title: 'SymPy H₀ Algorithms',
        description:
          'Audited symbolic and number-theoretic algorithms verified against SymPy 1.14.0: Miller–Bach primality, Tonelli–Shanks, factorization-free modular roots, and a two-tier Grothendieck–Katz p-curvature oracle, backed by 94 Hypothesis tests and four upstream SymPy pull requests.',
        image: null,
        link: 'https://github.com/redcpp/sympy-h0',
      },
      {
        title: 'VCF/Plotein',
        description:
          'Clinical genomics web app for visualizing and prioritizing exome VCF variants on protein structures, published in Bioinformatics (Oxford Academic, 2019) with UNAM and Cambridge. Modernized in 2026 to Vue 3, Vite, Pinia, D3 v7, and client-side Web Worker streaming so patient data never leaves the browser.',
        image: { src: '/img/vcfplotein.webp', width: 3000, height: 2200 },
        link: 'https://github.com/redcpp/vcfplotein',
      },
      {
        title: 'Universidades México',
        description:
          'Vocational directory consolidating official Mexican Ministry of Education (SEP) records. Rebuilt in 2026 as a zero-operating-cost static Nuxt 3 site on Cloudflare’s edge covering 3,467 universities and 27,798 programs across ~22,000 indexable pages, with instant typo-tolerant search and a 73 KB map.',
        image: null,
        link: 'https://github.com/redcpp/universidades-nuxt',
        archive: 'https://universidades-mexico.pages.dev',
      },
      {
        title: 'Algorand-IPFS',
        description:
          'Client-side AES-256 encrypted file sharing backed by IPFS storage and an immutable per-account Algorand index. Featured on the Algorand Developer Portal, my most-starred public repository, and modernized in 2026 after upstream API sunsets.',
        image: null,
        link: 'https://github.com/redcpp/algorand-ipfs-js',
      },
      {
        title: 'Algorand Vue RT',
        description:
          'Real-time generative visualization of the Algorand TestNet: every confirmed block rendered as a colored square on a p5.js canvas. Vue 2 + algosdk.',
        image: { src: '/img/algorand-vue-rt.webp', width: 2880, height: 1800 },
        link: 'https://github.com/redcpp/algorand-vue-rt',
      },
      {
        title: 'Competitive Programming',
        description:
          'Weekly LeetCode contests (1,733 rating, top 12%) and 900+ archived C++ and Python solutions from 2015 to 2018 for Codeforces, ACM-ICPC, and Project Euler.',
        image: null,
        link: LEETCODE,
        archive: 'https://github.com/redcpp/Competitive-Programming',
      },
    ],
    screenshotAlt: (title) => `${title} screenshot`,
    publications: PUBLICATIONS,
    education: [
      {
        years: '2026 – present',
        title: 'M.S. Computer Science (in progress)',
        org: 'University of Colorado Boulder',
        description: '',
      },
      {
        years: '2015 – 2018',
        title: 'B.Sc. Software Engineering',
        org: 'Universidad Autonoma de Queretaro',
        description: 'GPA 9.5/10.',
      },
    ],
    honors: [
      { text: '2025 – 2026 — Member of AMPI México, the Mexican Association of Real Estate Professionals' },
      {
        text: '2022 — Credential of Readiness (CORe), Harvard Business School Online: Business Analytics, Economics for Managers, Financial Accounting',
        href: HBS_CORE,
      },
      { text: 'Toptal — Vetted top 3% software engineering network' },
      { text: '2018 — ACM-ICPC Regional Finalist, Mexico & Central America' },
      { text: '2017 — ACM-ICPC Honorable Mention, Mexico & Central America' },
    ],
    sport: [
      {
        text: '2026 — GFNY Cozumel finisher (154 km, two laps of the island)',
      },
      {
        // No link: ZwiftPower shows profiles only to signed-in users.
        text: '2026 — Zwift cycling races, category C: a podium (2nd place) and six top-10 finishes',
      },
      {
        text: '2024 – 2025 — Ironman 70.3 finisher: Riviera Nayarit (2024) and Monterrey (2025)',
        href: IRONMAN,
      },
    ],
    skills: [
      {
        title: 'AI & Agents',
        items:
          'Claude & OpenAI APIs, MCP servers, operational agents (WhatsApp, Telegram, CRM), local inference (Apple Silicon, MLX, Tailscale), document automation',
      },
      { title: 'Languages', items: 'Python, TypeScript / JavaScript, SQL, C++, Swift' },
      {
        title: 'Backend & Data',
        items:
          'Flask, Django, Node.js, Cloudflare Workers & D1, REST API design, PostgreSQL, pandas, data pipelines, ETL',
      },
      { title: 'Frontend & Web', items: 'Astro, React, Next.js, Vue.js, Nuxt, Tailwind CSS' },
      {
        title: 'Cloud & Infra',
        items:
          'Cloudflare (Pages, Workers, R2, DNS), AWS (EC2, S3, Lambda, RDS), Oracle Cloud (OCI), Docker, Linux, Git, CI/CD',
      },
      {
        title: 'Integrations & Systems',
        items: 'Soft Restaurant, Meta Ads, 21 Online, Airtable, Stripe, CAD-to-Blender automation',
      },
    ],
    spokenLanguages: 'Languages: Spanish (native), English (fluent), Italian.',
  },

  es: {
    meta: {
      title: 'CV — Diego Anaya',
      description:
        'CV de Diego Anaya: ingeniería de IA y software dentro de negocios. Experiencia, código abierto, publicaciones, formación y competencias.',
    },
    role: 'Ingeniería de IA y sistemas dentro de negocios',
    headings: {
      about: 'Resumen',
      experience: 'Experiencia',
      openSource: 'Código abierto',
      publications: 'Publicaciones',
      education: 'Formación',
      honors: 'Distinciones y certificaciones',
      sport: 'Deporte',
      skills: 'Competencias técnicas',
    },
    about:
      'Ingeniero de software y constructor de sistemas de inteligencia artificial con 7 años en ingeniería de producción (Oracle Cloud, plataformas de salud en Estados Unidos, protocolos DeFi y genómica clínica) junto con la operación de mis propias empresas. Trabajo como ingeniero en campo: me siento con el equipo que ejecuta la operación, construyo agentes, integraciones y software a la medida sobre las herramientas que ya usan y me quedo hasta que funciona. Cofundador de Mundo Cognitivo, CTO de CAM Grupo, broker de Century 21 CAM Grupo y Vicepresidente de IA en CANACO SERVYTUR Puerto Vallarta. Curso la maestría en Ciencias de la Computación en CU Boulder.',
    experience: [
      {
        years: 'Nov 2026 – actualidad',
        title: 'Vicepresidente de Inteligencia Artificial',
        org: 'CANACO SERVYTUR Puerto Vallarta',
        bullets: [
          'Construyo el sistema operativo de la cámara: padrón de afiliados, CRM de prospectos, cobro con tarjeta, OXXO y SPEI, facturación y un agente de WhatsApp.',
          'Lancé canacopv.org con 159 páginas, directorio de 136 negocios afiliados, eventos y blog.',
          'Elaboré más de mil páginas de análisis, incluido el libro institucional de 347 páginas con el plan para crecer a 800 afiliados.',
          'Diseñé los programas para afiliados (Vitrina, Pregúntale y Pide) y un kit de marca de 159 archivos.',
        ],
      },
      {
        years: 'Jun 2026 – actualidad',
        title: 'Cofundador',
        org: 'Mundo Cognitivo',
        bullets: [
          'Firma de IA, integración y software a la medida que construye dentro de la operación de cada cliente.',
          'Para una marca de restaurantes con 178 mil seguidores y 7 sucursales: integración con Soft Restaurant, automatización nocturna de Meta Ads con control de presupuesto por sucursal, una página por sucursal y SEO local. En dos sucursales los clics diarios pasaron de 251 a 760 con menos gasto.',
          'Para una agencia inmobiliaria: sitio web y un conector de 48 herramientas para operar el negocio desde Claude, más CRM, alertas y medición de anuncios.',
          'Motor de propuestas que lee el sitio del prospecto y arma una página a la medida con asistente de demostración y calculadora de valor (+650 propuestas generadas), además de Aprende, un curso de 37 lecciones y examen final en español alineado a Claude Associate.',
        ],
      },
      {
        years: 'Ago 2025 – actualidad',
        title: 'Dueño y broker',
        org: 'Century 21 CAM Grupo',
        bullets: [
          'Convertí la agencia en una oficina «agentic first» con CRM propio, agentes de IA y un concierge de WhatsApp que califica prospectos, agenda visitas y calcula enganche y mensualidades.',
          'Enruté los correos de 9 buzones a Telegram en 12 a 18 segundos con dueño, reloj de reasignación automática y reportes diarios a las 8:00 y 19:00.',
          'Construí un publicador propio de redes (16 cuentas en 5 marcas) y software que opera el portal 21 Online de la franquicia (1,942 rutas) sin captura manual; el sistema ya se ofrece a otras inmobiliarias.',
          'Automaticé contratos inmobiliarios regulados (NOM-247) con plantillas y servidores MCP sobre la API de Claude, reduciendo la redacción de días a menos de una hora.',
          'Opero un servidor privado de inferencia de LLM on-premise (Apple Silicon, MLX, Tailscale) y un tablero de inteligencia de mercado sobre transacciones MLS (Python, pandas, PostgreSQL) para que los datos confidenciales nunca salgan de la red interna.',
        ],
      },
      {
        years: '2020 – actualidad',
        title: 'Director de Tecnología (CTO)',
        org: 'CAM Grupo',
        bullets: [
          'Arquitectura tecnológica para una desarrolladora inmobiliaria en Riviera Nayarit y Bahía de Banderas.',
          'Fábrica de renders fieles al plano: modelos 3D levantados directo del CAD con Blender e IA y precisión de centímetros, ahorrando cientos de miles de pesos en render externo.',
          'Seis sitios en producción sobre Cloudflare (Del Lago, Cumbres de Mita, Kumo Living, Higuera Residence, Malawi y camgrupo.com) con analítica, SEO y un monitor que prueba cada formulario cada hora.',
          'Kits para agencias en dos ediciones y dos idiomas y plano interactivo de 157 lotes en Cumbres de Mita: lona, brochure, reels y sitio salen de una sola fuente y se regeneran con un comando, sin rentas mensuales.',
        ],
      },
      {
        years: '2021 – 2023',
        title: 'Desarrollador full stack (contratista)',
        org: 'Augusto Digital',
        bullets: [
          'Decentracare: tomé el MVP de una plataforma de contratación de personal de salud y fui responsable de ella durante dos años (React, Python/Flask, PostgreSQL, AWS); la red creció a más de 350 clínicos.',
          'ADHD Online: construí y mantuve el flujo principal de evaluación y el panel del paciente en Vue.js, y corregí errores de producción que llevaban tiempo abiertos.',
          'Trabajé de forma asíncrona con un equipo en Estados Unidos durante varios años: definía el alcance de los tickets, entregaba cada semana y me encargaba de los despliegues y el soporte en producción.',
        ],
      },
      {
        years: '2021 – 2022',
        title: 'Desarrollador core',
        org: 'xBacked DAO',
        bullets: [
          'Construí la aplicación web y la conexión de wallets de xUSD, una stablecoin colateralizada en Algorand.',
          'Coautor del Litepaper v2.0 y de los documentos de diseño ADR-46 y ADR-47; el ADR-47 detuvo un lanzamiento que habría diluido el colateral.',
          'Publiqué tutoriales de cripto y dos ejemplos de código abierto destacados en el Algorand Developer Portal.',
        ],
      },
      {
        years: '2019 – 2021',
        title: 'Desarrollador de software II',
        org: 'Oracle — Big Data Service (OCI)',
        bullets: [
          'Automaticé la validación del reimaging de Oracle Big Data Appliance en todo el hardware soportado, reduciendo cada liberación de 1 a 2 semanas de instalaciones manuales a cerca de 2 días sin supervisión.',
          'Construí pipelines de imágenes de OCI para migrar a la nube aplicaciones de Big Data on-premise (servicios REST en Python, Docker, TeamCity, Artifactory).',
          'Guardias en la rotación global para incidentes de severidad 1; análisis de causa raíz de caídas en producción de clientes empresariales.',
        ],
      },
      {
        years: '2018',
        title: 'Practicante de ingeniería de software',
        org: 'LIIGH — Laboratorio de Genómica del Cáncer',
        bullets: [
          'Diseñé y construí VCF/Plotein (Vue.js, Node.js) para la interpretación clínica de variantes genómicas de secuenciación de exoma; coautor del artículo resultante en Bioinformatics (2019), con la UNAM y Cambridge.',
        ],
      },
    ],
    projects: [
      {
        title: 'Hurwitz-4D KV-Cache',
        description:
          'Compresión física exacta de caché KV a 2.500 bits por elemento (6.40× frente a FP16, cero calibración) con el retículo de cuaterniones de Hurwitz en 4D y rotación Walsh-Hadamard. Auditada en cuatro LLMs reales con 167 pruebas formales y demo en Hugging Face.',
        image: null,
        link: 'https://github.com/redcpp/hurwitz-kv-chargedbits',
        archive: 'https://huggingface.co/spaces/redcpp/hurwitz-kv-chargedbits',
      },
      {
        title: 'SymPy H₀ Algorithms',
        description:
          'Algoritmos simbólicos y de teoría de números verificados contra SymPy 1.14.0: primalidad Miller–Bach, Tonelli–Shanks, raíces modulares sin factorizar p − 1 y un oráculo de p-curvatura de Grothendieck–Katz en dos niveles, con 94 pruebas en Hypothesis y cuatro pull requests enviados a SymPy.',
        image: null,
        link: 'https://github.com/redcpp/sympy-h0',
      },
      {
        title: 'VCF/Plotein',
        description:
          'Aplicación web de genómica clínica para visualizar y priorizar variantes de archivos VCF de exoma sobre estructuras de proteínas, publicada en Bioinformatics (Oxford Academic, 2019) con la UNAM y Cambridge. Modernizada en 2026 a Vue 3, Vite, Pinia, D3 v7 y Web Workers en el navegador para resguardar los datos clínicos.',
        image: { src: '/img/vcfplotein.webp', width: 3000, height: 2200 },
        link: 'https://github.com/redcpp/vcfplotein',
      },
      {
        title: 'Universidades México',
        description:
          'Directorio vocacional que reúne los registros oficiales de la SEP. Reconstruido en 2026 en Nuxt 3 sobre Cloudflare con costo operativo cero: 3,467 universidades, 27,798 programas y cerca de 22,000 páginas indexables, búsqueda tolerante a errores y un mapa de 73 KB.',
        image: null,
        link: 'https://github.com/redcpp/universidades-nuxt',
        archive: 'https://universidades-mexico.pages.dev',
      },
      {
        title: 'Algorand-IPFS',
        description:
          'Compartición de archivos cifrados con AES-256 en el dispositivo del usuario, almacenamiento en IPFS e índice inmutable por cuenta en Algorand. Destacado en el Algorand Developer Portal, mi repositorio más estrellado y modernizado en 2026.',
        image: null,
        link: 'https://github.com/redcpp/algorand-ipfs-js',
      },
      {
        title: 'Algorand Vue RT',
        description:
          'Visualización generativa en tiempo real de la TestNet de Algorand: cada bloque confirmado se dibuja como un cuadro de color en un canvas de p5.js. Vue 2 + algosdk.',
        image: { src: '/img/algorand-vue-rt.webp', width: 2880, height: 1800 },
        link: 'https://github.com/redcpp/algorand-vue-rt',
      },
      {
        title: 'Programación competitiva',
        description:
          'Concursos semanales en LeetCode (rating 1,733, 12% superior) y más de 900 soluciones en C++ y Python de 2015 a 2018 para Codeforces, ACM-ICPC y Project Euler archivadas en GitHub.',
        image: null,
        link: LEETCODE,
        archive: 'https://github.com/redcpp/Competitive-Programming',
      },
    ],
    screenshotAlt: (title) => `Captura de pantalla de ${title}`,
    publications: PUBLICATIONS,
    education: [
      {
        years: '2026 – actualidad',
        title: 'Maestría en Ciencias de la Computación (en curso)',
        org: 'University of Colorado Boulder',
        description: '',
      },
      {
        years: '2015 – 2018',
        title: 'Licenciatura en Ingeniería de Software',
        org: 'Universidad Autónoma de Querétaro',
        description: 'Promedio 9.5/10.',
      },
    ],
    honors: [
      { text: '2025 – 2026 — Asociado de AMPI México, la Asociación Mexicana de Profesionales Inmobiliarios' },
      {
        text: '2022 — Credential of Readiness (CORe), Harvard Business School Online: Business Analytics, Economics for Managers y Financial Accounting',
        href: HBS_CORE,
      },
      { text: 'Toptal — Red evaluada del 3% superior de ingenieros de software' },
      { text: '2018 — Finalista regional del ACM-ICPC, México y Centroamérica' },
      { text: '2017 — Mención honorífica en el ACM-ICPC, México y Centroamérica' },
    ],
    sport: [
      {
        text: '2026 — Finisher de GFNY Cozumel (154 km, dos vueltas a la isla)',
      },
      {
        // Sin enlace: ZwiftPower solo muestra perfiles con sesión iniciada.
        text: '2026 — Carreras de ciclismo en Zwift, categoría C: un podio (2.º lugar) y seis top 10',
      },
      {
        text: '2024 – 2025 — Finisher de Ironman 70.3: Riviera Nayarit (2024) y Monterrey (2025)',
        href: IRONMAN,
      },
    ],
    skills: [
      {
        title: 'IA y agentes',
        items:
          'APIs de Claude y OpenAI, servidores MCP, agentes operativos (WhatsApp, Telegram, CRM), inferencia local (Apple Silicon, MLX, Tailscale), automatización documental',
      },
      { title: 'Lenguajes', items: 'Python, TypeScript / JavaScript, SQL, C++, Swift' },
      {
        title: 'Backend y datos',
        items:
          'Flask, Django, Node.js, Cloudflare Workers y D1, diseño de APIs REST, PostgreSQL, pandas, pipelines de datos, ETL',
      },
      { title: 'Frontend y web', items: 'Astro, React, Next.js, Vue.js, Nuxt, Tailwind CSS' },
      {
        title: 'Nube e infraestructura',
        items:
          'Cloudflare (Pages, Workers, R2, DNS), AWS (EC2, S3, Lambda, RDS), Oracle Cloud (OCI), Docker, Linux, Git, CI/CD',
      },
      {
        title: 'Integraciones y sistemas',
        items: 'Soft Restaurant, Meta Ads, 21 Online, Airtable, Stripe, automatización CAD a Blender',
      },
    ],
    spokenLanguages: 'Idiomas: español (nativo), inglés (fluido), italiano.',
  },
};
