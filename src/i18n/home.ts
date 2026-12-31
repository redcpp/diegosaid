/**
 * The home page's content in both languages: what Diego builds, how he works,
 * what is running in production now, and how to reach him. The CV lives in
 * cv.ts; the home links to both the CV and /papers/.
 *
 * `now` is dated on purpose. It goes stale as projects ship or seasons change,
 * and the date tells the reader how fresh it is. Update both together.
 */

import type { Lang } from '@/i18n';
import { IRONMAN } from '@/i18n/cv';

interface Home {
  meta: { title: string; description: string };
  tagline: string;
  /**
   * Credentials under the tagline, each linked to its evidence: the CV,
   * published papers, or official race results. A path starting with / is
   * localized where it renders. Only facts that a reader can check.
   */
  credentials: { label: string; href: string }[];
  location: string;
  headings: { now: string; work: string };
  /** Shown beside the "now" heading. */
  nowUpdated: string;
  /** How Diego works: the causal bridge before the active systems list. */
  nowIntro: string;
  now: string[];
  /** One short narrative paragraph on the engineering foundation, leading to CV and Papers. */
  work: string;
  workLink: string;
  papersLink: string;
  contactLabels: { email: string };
  /** The line under the contact details. */
  contactNote: string;
}

export const HOME: Record<Lang, Home> = {
  es: {
    meta: {
      title: 'Diego Anaya — Sistemas de IA para negocios e ingeniería de software',
      description:
        'Construyo sistemas de inteligencia artificial, integraciones y software a la medida dentro de negocios en México. Ensayos, investigación aplicada y notas de campo.',
    },
    tagline:
      'Construyo los sistemas que hacen que un negocio venda más y trabaje con menos esfuerzo: agentes de IA, integraciones y software a la medida. Aquí publico mis ensayos, mi investigación y lo que aprendo operando empresas.',
    credentials: [
      { label: 'Cofundador, Mundo Cognitivo', href: '/cv/' },
      { label: 'CTO, CAM Grupo', href: '/cv/' },
      { label: 'Broker, Century 21 CAM Grupo', href: '/cv/' },
      { label: 'VP de IA, CANACO Vallarta', href: '/cv/' },
      { label: 'Ex Oracle Cloud', href: '/cv/' },
      { label: 'Bioinformatics (Oxford) y Zenodo', href: '/papers/' },
      { label: 'Dos veces finisher de Ironman 70.3', href: IRONMAN },
    ],
    location: 'México (UTC−6)',
    headings: { now: 'Ahora', work: 'Trayectoria' },
    nowUpdated: 'diciembre 2026',
    nowIntro:
      'Trabajo como ingeniero en campo (forward deployed engineer). Me siento con quien hace el trabajo, entiendo la operación y construyo lo que falta conectado a las herramientas que el negocio ya usa, desde el punto de venta y el CRM hasta WhatsApp, el correo y la pauta. Después me quedo hasta que el sistema funciona solo.',
    now: [
      'Cofundé Mundo Cognitivo, donde construimos software e IA dentro del negocio de cada cliente. Para una marca de restaurantes con 7 sucursales integramos Soft Restaurant y automatizamos su pauta en Meta; en dos sucursales los clics diarios pasaron de 251 a 760 con menos gasto. Desde ahí también lanzamos Aprende, un curso en español de 37 lecciones alineado a Claude Associate.',
      'Dirijo Century 21 CAM Grupo bajo una operación «agentic first». Un concierge en WhatsApp califica y agenda visitas, 9 buzones llegan a Telegram en menos de 20 segundos con reloj de reasignación y publicamos 16 cuentas en 5 marcas desde software propio. Además operamos el portal 21 Online sin captura manual, y hoy llevamos ese sistema a otras inmobiliarias.',
      'Como CTO de CAM Grupo, una desarrolladora en Riviera Nayarit y Bahía de Banderas, construí nuestra fábrica de renders desde planos CAD con Blender e IA. También operamos seis sitios en Cloudflare con monitoreo horario, kits bilingües para agencias y un plano interactivo de 157 lotes generados desde una sola fuente.',
      'Como Vicepresidente de Inteligencia Artificial de la CANACO SERVYTUR Puerto Vallarta, construyo el sistema de la cámara: padrón de afiliados, CRM, cobro, facturación y agente de WhatsApp. Lanzamos canacopv.org con directorio de 136 negocios y más de mil páginas de análisis hacia la meta de 800 afiliados.',
      'Curso la maestría en Ciencias de la Computación en CU Boulder y publico investigación aplicada en abierto. En diciembre liberé dos preprints con DOI en Zenodo sobre compresión física de caché KV con cuaterniones de Hurwitz (6.4× menos memoria) y algoritmos simbólicos verificados contra SymPy.',
      'Entreno resistencia todo el año: soy dos veces finisher de Ironman 70.3, completé el GFNY Cozumel (154 km) y corro carreras semanales de ciclismo en Zwift.',
    ],
    work: 'Antes de integrar IA dentro de empresas pasé siete años en ingeniería de producción. Empecé creando herramientas de genómica clínica en el LIIGH de la UNAM, publicadas en Bioinformatics de Oxford, y luego automaticé pipelines y validaciones en Oracle Cloud. Después operé plataformas de salud para equipos en Estados Unidos y coescribí el diseño de una stablecoin en Algorand, donde un análisis formal evitó un lanzamiento que habría diluido el colateral.',
    workLink: 'El detalle está en el CV →',
    papersLink: 'Publicaciones y preprints →',
    contactLabels: { email: 'Correo' },
    contactNote:
      'Si buscas integrar inteligencia artificial, automatizaciones o software a la medida en tu empresa, o conversar sobre investigación y proyectos técnicos, escríbeme por correo. Trabajo en español e inglés.',
  },
  en: {
    meta: {
      title: 'Diego Anaya — AI systems for businesses & software engineering',
      description:
        'I build AI systems, integrations, and custom software inside businesses in Mexico. Essays, applied research, and field notes.',
    },
    tagline:
      'I build the systems that help a business sell more and run with less effort: AI agents, integrations, and custom software. Here I publish my essays, research, and what I learn running companies.',
    credentials: [
      { label: 'Co-founder, Mundo Cognitivo', href: '/cv/' },
      { label: 'CTO, CAM Grupo', href: '/cv/' },
      { label: 'Broker, Century 21 CAM Grupo', href: '/cv/' },
      { label: 'VP of AI, CANACO Vallarta', href: '/cv/' },
      { label: 'Ex Oracle Cloud', href: '/cv/' },
      { label: 'Bioinformatics (Oxford) & Zenodo', href: '/papers/' },
      { label: 'Two-time Ironman 70.3 finisher', href: IRONMAN },
    ],
    location: 'Mexico (UTC−6)',
    headings: { now: 'Now', work: 'Background' },
    nowUpdated: 'December 2026',
    nowIntro:
      'I work as a forward-deployed engineer. I sit with the people who do the work, learn how the operation runs, and build what is missing on top of the tools the business already uses, from point of sale and CRM to WhatsApp, email, and ad platforms. Then I stay until the system runs on its own.',
    now: [
      'I co-founded Mundo Cognitivo, where we build custom software and AI inside each client’s operation. For a 7-location restaurant brand we integrated Soft Restaurant and automated their Meta ads; in two locations daily clicks grew from 251 to 760 on lower spend. Through Aprende we also built a 37-lesson Spanish course aligned with Claude Associate.',
      'I run Century 21 CAM Grupo as an agentic-first brokerage. A WhatsApp concierge qualifies leads and books visits, 9 inboxes route to Telegram in under 20 seconds with a reassignment clock, and our own publisher runs 16 accounts across 5 brands. We also operate the 21 Online portal without manual entry, and we are now bringing this system to other brokerages.',
      'As CTO of CAM Grupo, a real estate developer in Riviera Nayarit and Bahía de Banderas, I built our CAD-to-Blender and AI render factory. We also run six Cloudflare sites with hourly form checks, bilingual broker kits, and an interactive 157-lot site plan compiled from a single source.',
      'As Vice President of Artificial Intelligence at CANACO SERVYTUR Puerto Vallarta, I am building the chamber’s core system: member registry, CRM, payments, invoicing, and a WhatsApp agent. We launched canacopv.org with a 136-business directory and over a thousand pages of analysis toward 800 members.',
      'I am completing an M.S. in Computer Science at CU Boulder and publishing open applied research. In December I released two Zenodo preprints with permanent DOIs: physical 6.4× KV-cache compression with Hurwitz quaternions and audited symbolic algorithms verified against SymPy.',
      'I train endurance sports year-round: two-time Ironman 70.3 finisher, GFNY Cozumel (154 km) finisher, and weekly Zwift cycling races.',
    ],
    work: 'Before integrating AI inside businesses I spent seven years in production software engineering. I started building clinical genomics tools at LIIGH-UNAM, published in Oxford’s Bioinformatics, and then automated validation and cloud pipelines at Oracle Cloud. After that I ran healthcare platforms for US teams and co-authored collateral design for an Algorand stablecoin, where a formal analysis stopped a launch that would have diluted the backing.',
    workLink: 'The details are in the CV →',
    papersLink: 'Publications and preprints →',
    contactLabels: { email: 'Email' },
    contactNote:
      'If you want to integrate AI, automations, or custom software into your business, or talk about research and technical work, write to me directly. I work in Spanish and English.',
  },
};
