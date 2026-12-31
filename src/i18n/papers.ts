/**
 * The Papers page's content in both languages. Both halves share the exact
 * same sections, paper count, and link count so the bilingual skeleton test
 * stays green and neither language drifts from the other.
 *
 * Official published paper titles and author credits remain verbatim as
 * indexed by Crossref (Oxford Academic) and Zenodo.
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
  doi: string;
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
  cvNotePrefix: string;
  cvNoteLink: string;
  cvNoteSuffix: string;
}

const HURWITZ_AUTHORS: PaperAuthor[] = [{ name: 'Diego Said Anaya-Mancilla', self: true }];

const SYMPY_AUTHORS: PaperAuthor[] = [{ name: 'Diego Said Anaya-Mancilla', self: true }];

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
      title: 'Papers — Diego A',
      description:
        'Artículos revisados por pares y preprints técnicos con código reproducible, pruebas formales y DOI permanente.',
    },
    title: 'Papers',
    intro:
      'Artículos revisados por pares y preprints técnicos con código reproducible, pruebas formales y DOI permanente.',
    sections: [
      {
        id: 'preprints',
        heading: 'Preprints',
        papers: [
          {
            ref: '[P1]',
            title:
              'Hurwitz-4D Quaternion Lattice Physical KV-Cache Compression at Exact 2.500 Bits per Element',
            authors: HURWITZ_AUTHORS,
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
            authors: SYMPY_AUTHORS,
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
    ],
    cvNotePrefix: 'Los documentos de diseño técnico de industria (ADR-46, ADR-47 y xBacked Litepaper v2.0) están listados en el ',
    cvNoteLink: 'CV',
    cvNoteSuffix: '.',
  },

  en: {
    meta: {
      title: 'Papers — Diego A',
      description:
        'Peer-reviewed articles and technical preprints with reproducible code, formal tests, and permanent DOIs.',
    },
    title: 'Papers',
    intro:
      'Peer-reviewed articles and technical preprints with reproducible code, formal tests, and permanent DOIs.',
    sections: [
      {
        id: 'preprints',
        heading: 'Preprints',
        papers: [
          {
            ref: '[P1]',
            title:
              'Hurwitz-4D Quaternion Lattice Physical KV-Cache Compression at Exact 2.500 Bits per Element',
            authors: HURWITZ_AUTHORS,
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
            authors: SYMPY_AUTHORS,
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
    ],
    cvNotePrefix: 'Industry technical design documents (ADR-46, ADR-47, and xBacked Litepaper v2.0) are listed on the ',
    cvNoteLink: 'CV',
    cvNoteSuffix: '.',
  },
};
