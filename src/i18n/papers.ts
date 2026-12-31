/**
 * The Papers page's content in both languages. Both halves share the exact
 * same sections, paper count, and link count so the bilingual skeleton test
 * stays green and neither language drifts from the other.
 *
 * Official published paper titles and author credits remain verbatim as
 * indexed by Crossref (Oxford Academic), Zenodo, and xBacked Protocol Research.
 */

import type { Lang } from '@/i18n';

export interface PaperLink {
  label: string;
  href: string;
  /** Primary action link (rendered in accent colour, e.g. PDF or journal page). */
  primary?: boolean;
}

export interface PaperAuthor {
  name: string;
  /** Highlights Diego's position in the official author list. */
  self?: boolean;
}

export interface PaperEntry {
  /** Short reference marker set in mono and citation green, matching the CV. */
  ref: string;
  title: string;
  authors: PaperAuthor[];
  role: string;
  venue: string;
  date: string;
  pages?: string;
  /** Optional permanent DOI (present for Zenodo preprints and peer-reviewed articles). */
  doi?: string;
  summary: string;
  links: PaperLink[];
}

export interface PaperSection {
  id: string;
  heading: string;
  papers: PaperEntry[];
}

export interface PapersPage {
  meta: { title: string; description: string };
  title: string;
  intro: string;
  sections: PaperSection[];
}

const ACADEMIC_SELF: PaperAuthor[] = [{ name: 'Diego Said Anaya-Mancilla', self: true }];

const XBACKED_SELF: PaperAuthor[] = [{ name: 'Diego Anaya', self: true }];

const XBACKED_TEAM: PaperAuthor[] = [
  { name: 'Diego Anaya', self: true },
  { name: 'xBacked Protocol Team' },
];

// Exact author order indexed by Crossref for doi:10.1093/bioinformatics/btz458.
const VCF_AUTHORS: PaperAuthor[] = [
  { name: 'Raul Ossio' },
  { name: 'O. Isaac Garcia-Salinas' },
  { name: 'Diego Said Anaya-Mancilla', self: true },
  { name: 'Jair S. Garcia-Sotelo' },
  { name: 'Luis A. Aguilar' },
  { name: 'David J. Adams' },
  { name: 'Carla Daniela Robles-Espinoza' },
];

export const PAPERS: Record<Lang, PapersPage> = {
  es: {
    meta: {
      title: 'Papers — Diego Anaya',
      description:
        'Preprints técnicos, artículos revisados por pares y documentos de investigación de protocolo en industria con código y PDFs directos.',
    },
    title: 'Papers',
    intro:
      'Preprints técnicos con DOI permanente, artículos revisados por pares y notas formales de investigación de protocolos en industria.',
    sections: [
      {
        id: 'preprints',
        heading: 'Preprints',
        papers: [
          {
            ref: '[P1]',
            title:
              'Hurwitz-4D Quaternion Lattice Physical KV-Cache Compression at Exact 2.500 Bits per Element',
            authors: ACADEMIC_SELF,
            role: 'Autor único',
            venue: 'Preprint · Zenodo',
            date: 'Dic 2026',
            pages: '13 pp.',
            doi: '10.5281/zenodo.25843964',
            summary:
              'Compresión física exacta de caché KV a 2.500 bits/elemento (6.40× frente a FP16, cero calibración) mediante la red de cuaterniones enteros de Hurwitz D₄ y mezcla ortogonal Walsh-Hadamard. Evaluada en almacenamiento físico uint8+float16 sobre cuatro LLMs reales (Qwen2.5 0.5B–3B y SmolLM2-1.7B): reduce ΔPPL 2.70× frente a KIVI-2bit en Qwen2.5-3B (−32.0% adicional sobre Hadamard+1D), eleva la recuperación exacta en 1K–4K de 50.0% a 83.3% (50/60) y cuenta con 167 pruebas formales y auditoría red-team aprobada.',
            links: [
              { label: 'PDF', href: '/papers/hurwitz-4d-kv-cache-2026.pdf', primary: true },
              { label: 'DOI', href: 'https://doi.org/10.5281/zenodo.25843964' },
              { label: 'GitHub', href: 'https://github.com/redcpp/hurwitz-kv-chargedbits' },
              {
                label: 'Hugging Face',
                href: 'https://huggingface.co/spaces/redcpp/hurwitz-kv-chargedbits',
              },
              { label: 'Ensayo', href: '/blog/comprimir-memoria-ia-cuaterniones-hurwitz/' },
            ],
          },
          {
            ref: '[P2]',
            title:
              'Audited Symbolic and Number-Theoretic Algorithms under the H₀ Completeness Hypothesis of constantterm/gln',
            authors: ACADEMIC_SELF,
            role: 'Autor único',
            venue: 'Preprint · Zenodo',
            date: 'Dic 2026',
            pages: '16 pp.',
            doi: '10.5281/zenodo.25843962',
            summary:
              'Estudio algorítmico verificado contra SymPy 1.14.0 que separa con disciplina epistémica el Régimen I (primalidad Miller–Bach, Tonelli–Shanks y raíces modulares r-ésimas Adleman–Manders–Miller sin factorizar p − 1, 1,018×–32,902× más rápidas en cofactores semiprimos difíciles) del Régimen II (oráculo modular de p-curvatura de Grothendieck–Katz en dos niveles con 22/22 de precisión y 346.50× de aceleración mediana frente a dsolve). Incluye 94 pruebas con Hypothesis, reporte congelado con SHA-256 y cuatro pull requests incondicionales enviados a SymPy.',
            links: [
              { label: 'PDF', href: '/papers/sympy-h0-algorithms-2026.pdf', primary: true },
              { label: 'DOI', href: 'https://doi.org/10.5281/zenodo.25843962' },
              { label: 'GitHub', href: 'https://github.com/redcpp/sympy-h0' },
              { label: 'SymPy Issue', href: 'https://github.com/sympy/sympy/issues/32124' },
            ],
          },
        ],
      },
      {
        id: 'peer-reviewed',
        heading: 'Artículos revisados por pares',
        papers: [
          {
            ref: '[1]',
            title:
              'VCF/Plotein: visualization and prioritization of genomic variants from human exome sequencing projects',
            authors: VCF_AUTHORS,
            role: '3.er autor',
            venue: 'Bioinformatics (Oxford Academic) · Vol. 35(22), pp. 4803–4805',
            date: 'Nov 2019',
            doi: '10.1093/bioinformatics/btz458',
            summary:
              'Aplicación web interactiva desarrollada en Vue.js en el LIIGH (UNAM) en colaboración con el Wellcome Sanger Institute (Cambridge) para visualizar, filtrar y priorizar variantes genómicas de archivos VCF de exoma humano sobre estructuras de proteínas. Todo el procesamiento se ejecuta de forma local en el navegador del usuario para resguardar la privacidad de los datos clínicos.',
            links: [
              {
                label: 'Oxford Academic',
                href: 'https://academic.oup.com/bioinformatics/article/35/22/4803/5510555',
                primary: true,
              },
              { label: 'DOI', href: 'https://doi.org/10.1093/bioinformatics/btz458' },
              { label: 'GitHub', href: 'https://github.com/redcpp/vcfplotein' },
            ],
          },
        ],
      },
      {
        id: 'industry',
        heading: 'Investigación de protocolo en industria (xBacked)',
        papers: [
          {
            ref: '[T1]',
            title: 'On LP-Backed Stablecoin Issuance: A Formal Case Against the Pact xUSD Launch',
            authors: XBACKED_SELF,
            role: 'Autor único',
            venue: 'xBacked Protocol Research · ADR-47',
            date: 'Feb 2022',
            pages: '7 pp.',
            summary:
              'Análisis formal que demuestra tres resultados de imposibilidad sobre emitir stablecoins sin colateral en vault declarando tokens LP de un AMM de producto constante como respaldo: circularidad en único LP, extracción silenciosa de valor (1 − β)y a LPs externos y dilución del colateral libre, además de insolvencia estructural ante cualquier caída superior a 75% en el token socio. Detuvo el lanzamiento en los términos propuestos.',
            links: [
              { label: 'PDF', href: '/papers/xbacked-adr47-lp-backed-issuance.pdf', primary: true },
              { label: 'Ensayo comentado', href: '/blog/adr47/' },
              { label: 'Versión ingenieros', href: '/blog/adr47-for-engineers/' },
            ],
          },
          {
            ref: '[T2]',
            title:
              'Vault Looping: A Closed-Form Analysis of Recursive Leverage in Collateralized Stablecoin Protocols',
            authors: XBACKED_SELF,
            role: 'Autor único',
            venue: 'xBacked Protocol Research · ADR-46',
            date: '2022',
            pages: '7 pp.',
            summary:
              'Derivación en forma cerrada del apalancamiento recursivo entre una stablecoin sobrecolateralizada (xUSD) y un mercado monetario externo (Folks Finance): el límite de colateral es una serie geométrica L∞ = cr / (cr − LTV), la exposición neta direccional permanece fija en C₀ (estrategia de carry, no de apalancamiento direccional) y el riesgo de liquidación bidireccional (8.33% a la baja, 6.25% al alza) se exporta sobre usuarios sin apalancamiento.',
            links: [
              { label: 'PDF', href: '/papers/xbacked-adr46-vault-looping.pdf', primary: true },
              { label: 'Ensayo comentado', href: '/blog/adr46/' },
            ],
          },
          {
            ref: '[T3]',
            title: 'xBacked Litepaper v2.0',
            authors: XBACKED_TEAM,
            role: 'Coautor',
            venue: 'xBacked DAO · Algorand',
            date: 'Mar 2022',
            summary:
              'Especificación de diseño de xUSD, stablecoin sobrecolateralizada en Algorand: arquitectura de vaults (110% liquidación en contrato, 120% colchón en interfaz), fórmula cerrada de liquidación parcial, piso de redención, estructura de comisiones y keepers financiados por pool de staking.',
            links: [
              { label: 'Ensayo comentado', href: '/blog/xbacked-litepaper/', primary: true },
            ],
          },
        ],
      },
    ],
  },

  en: {
    meta: {
      title: 'Papers — Diego Anaya',
      description:
        'Technical preprints, peer-reviewed articles, and industry protocol research papers with reproducible code and direct PDFs.',
    },
    title: 'Papers',
    intro:
      'Technical preprints with permanent DOIs, peer-reviewed articles, and formal industry protocol research notes.',
    sections: [
      {
        id: 'preprints',
        heading: 'Preprints',
        papers: [
          {
            ref: '[P1]',
            title:
              'Hurwitz-4D Quaternion Lattice Physical KV-Cache Compression at Exact 2.500 Bits per Element',
            authors: ACADEMIC_SELF,
            role: 'Sole author',
            venue: 'Preprint · Zenodo',
            date: 'Dec 2026',
            pages: '13 pp.',
            doi: '10.5281/zenodo.25843964',
            summary:
              'Unconditional, zero-calibration, byte-exact 2.500 bits/element (6.40× vs. FP16) physical KV-cache compression grounded in the 4D Hurwitz integer quaternion lattice D₄ and Walsh-Hadamard mixing. Audited in real uint8+float16 PyTorch storage across four real LLMs (Qwen2.5 0.5B–3B and SmolLM2-1.7B): cuts ΔPPL by 2.70× vs. KIVI-2bit on Qwen2.5-3B (−32.0% further beyond Hadamard+1D), raises 1K–4K exact passkey retrieval from 50.0% to 83.3% (50/60), and ships with 167 formal tests and an approved two-round red-team audit.',
            links: [
              { label: 'PDF', href: '/papers/hurwitz-4d-kv-cache-2026.pdf', primary: true },
              { label: 'DOI', href: 'https://doi.org/10.5281/zenodo.25843964' },
              { label: 'GitHub', href: 'https://github.com/redcpp/hurwitz-kv-chargedbits' },
              {
                label: 'Hugging Face',
                href: 'https://huggingface.co/spaces/redcpp/hurwitz-kv-chargedbits',
              },
              { label: 'Essay', href: '/en/blog/compressing-ai-memory-hurwitz-quaternions/' },
            ],
          },
          {
            ref: '[P2]',
            title:
              'Audited Symbolic and Number-Theoretic Algorithms under the H₀ Completeness Hypothesis of constantterm/gln',
            authors: ACADEMIC_SELF,
            role: 'Sole author',
            venue: 'Preprint · Zenodo',
            date: 'Dec 2026',
            pages: '16 pp.',
            doi: '10.5281/zenodo.25843962',
            summary:
              'Algorithmic verification study against SymPy 1.14.0 separating Regime I (deterministic Miller–Bach primality, binary-Jacobi Tonelli–Shanks, and (p − 1)-factorization-free Adleman–Manders–Miller r-th roots running 1,018×–32,902× faster on hard semiprime cofactors) from Regime II (a two-tier Grothendieck–Katz modular p-curvature oracle achieving 22/22 accuracy and 346.50× median speedup over verified dsolve closed forms). Includes 94 Hypothesis/pytest tests, a SHA-256 frozen report, and four unconditional upstream SymPy pull requests.',
            links: [
              { label: 'PDF', href: '/papers/sympy-h0-algorithms-2026.pdf', primary: true },
              { label: 'DOI', href: 'https://doi.org/10.5281/zenodo.25843962' },
              { label: 'GitHub', href: 'https://github.com/redcpp/sympy-h0' },
              { label: 'SymPy Issue', href: 'https://github.com/sympy/sympy/issues/32124' },
            ],
          },
        ],
      },
      {
        id: 'peer-reviewed',
        heading: 'Peer-reviewed articles',
        papers: [
          {
            ref: '[1]',
            title:
              'VCF/Plotein: visualization and prioritization of genomic variants from human exome sequencing projects',
            authors: VCF_AUTHORS,
            role: '3rd author',
            venue: 'Bioinformatics (Oxford Academic) · Vol. 35(22), pp. 4803–4805',
            date: 'Nov 2019',
            doi: '10.1093/bioinformatics/btz458',
            summary:
              'Interactive Vue.js web application developed at LIIGH (UNAM) in collaboration with the Wellcome Sanger Institute (Cambridge) to visualize, filter, and prioritize human exome VCF genomic variants mapped onto protein structures. All computation runs locally in the user’s browser to keep patient sequencing data private.',
            links: [
              {
                label: 'Oxford Academic',
                href: 'https://academic.oup.com/bioinformatics/article/35/22/4803/5510555',
                primary: true,
              },
              { label: 'DOI', href: 'https://doi.org/10.1093/bioinformatics/btz458' },
              { label: 'GitHub', href: 'https://github.com/redcpp/vcfplotein' },
            ],
          },
        ],
      },
      {
        id: 'industry',
        heading: 'Industry protocol research (xBacked)',
        papers: [
          {
            ref: '[T1]',
            title: 'On LP-Backed Stablecoin Issuance: A Formal Case Against the Pact xUSD Launch',
            authors: XBACKED_SELF,
            role: 'Sole author',
            venue: 'xBacked Protocol Research · ADR-47',
            date: 'Feb 2022',
            pages: '7 pp.',
            summary:
              'Formal analysis proving three impossibility results against minting stablecoins without vault collateral and designating constant-product AMM LP tokens as backing: sole-LP circularity, non-consensual (1 − β)y value extraction from external LPs, and free-float dilution, plus structural insolvency beyond any 75% partner-token drawdown. Stopped the launch as proposed.',
            links: [
              { label: 'PDF', href: '/papers/xbacked-adr47-lp-backed-issuance.pdf', primary: true },
              { label: 'Annotated essay', href: '/en/blog/adr47/' },
              { label: 'For engineers', href: '/en/blog/adr47-for-engineers/' },
            ],
          },
          {
            ref: '[T2]',
            title:
              'Vault Looping: A Closed-Form Analysis of Recursive Leverage in Collateralized Stablecoin Protocols',
            authors: XBACKED_SELF,
            role: 'Sole author',
            venue: 'xBacked Protocol Research · ADR-46',
            date: '2022',
            pages: '7 pp.',
            summary:
              'Closed-form derivation of recursive mint-and-borrow leverage composing an overcollateralized stablecoin (xUSD) with an external money market (Folks Finance): limiting vault leverage follows a geometric series L∞ = cr / (cr − LTV), net dollar collateral exposure remains fixed at C₀ (a carry trade rather than directional leverage), and bidirectional liquidation risk (8.33% downside, 6.25% upside) is exported onto unlevered users.',
            links: [
              { label: 'PDF', href: '/papers/xbacked-adr46-vault-looping.pdf', primary: true },
              { label: 'Annotated essay', href: '/en/blog/adr46/' },
            ],
          },
          {
            ref: '[T3]',
            title: 'xBacked Litepaper v2.0',
            authors: XBACKED_TEAM,
            role: 'Co-author',
            venue: 'xBacked DAO · Algorand',
            date: 'Mar 2022',
            summary:
              'Protocol design specification for xUSD, an overcollateralized stablecoin on Algorand: vault architecture (110% contract liquidation line, 120% interface buffer), closed-form partial liquidation sizing, redemption floor, fee split, and staking-pool-funded keepers.',
            links: [
              { label: 'Annotated essay', href: '/en/blog/xbacked-litepaper/', primary: true },
            ],
          },
        ],
      },
    ],
  },
};
