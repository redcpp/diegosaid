import type { APIRoute } from 'astro';
import { EMAIL, getPosts, LANGS, postPath, PROFILES, type Lang } from '@/i18n';
import { IRONMAN } from '@/i18n/cv';
import { HOME } from '@/i18n/home';

/**
 * /llms.txt: the site described for a language model, per llmstxt.org.
 *
 * An assistant asked about Diego, or handed a link to the site, gets who he
 * is, what he does now, and every essay with a link to its plain Markdown
 * version, without parsing the pages. Built from the same data as the pages,
 * so it never drifts from them.
 */

const SITE = 'https://diegosaid.com';

const SECTION: Record<Lang, string> = {
  es: 'Escritos en español (idioma original)',
  en: 'Writing in English (translations)',
};

export const GET: APIRoute = async () => {
  const { tagline, nowIntro, now } = HOME.es;
  const lines = [
    '# Diego Anaya',
    '',
    `> ${HOME.en.tagline} Diego Anaya, Mexico. The site is in Spanish first, with every page translated to English under /en/.`,
    '',
    tagline,
    '',
    '## Ahora (now)',
    '',
    nowIntro,
    '',
    ...now.map((item) => `- ${item}`),
    '',
    '## Pages',
    '',
    `- [Inicio](${SITE}/): quién soy, qué hago ahora y escritos recientes`,
    `- [Papers](${SITE}/papers/): artículos revisados por pares y preprints técnicos ([English](${SITE}/en/papers/))`,
    `- [CV](${SITE}/cv/): experiencia, código abierto, publicaciones y formación ([English](${SITE}/en/cv/))`,
    `- [Home in English](${SITE}/en/)`,
    '',
  ];

  for (const lang of LANGS) {
    lines.push(`## ${SECTION[lang]}`, '');
    for (const post of await getPosts(lang)) {
      const markdown = postPath(post).replace(/\/$/, '.md');
      lines.push(`- [${post.data.title}](${SITE}${markdown}): ${post.data.excerpt}`);
    }
    lines.push('');
  }

  lines.push(
    '## Papers & Preprints',
    '',
    `- [Hurwitz-4D Quaternion Lattice Physical KV-Cache Compression at Exact 2.500 Bits per Element](${SITE}/papers/hurwitz-4d-kv-cache-2026.pdf) (Preprint, Dec 2026; DOI: https://doi.org/10.5281/zenodo.25843964): unconditional zero-calibration 2.500 bpw (6.40x vs. FP16) KV-cache compression across four real LLMs.`,
    `- [Audited Symbolic and Number-Theoretic Algorithms under the H0 Completeness Hypothesis of constantterm/gln](${SITE}/papers/sympy-h0-algorithms-2026.pdf) (Preprint, Dec 2026; DOI: https://doi.org/10.5281/zenodo.25843962): two-tier Grothendieck-Katz p-curvature oracle and (p-1)-factorization-free modular roots verified against SymPy 1.14.0.`,
    `- [VCF/Plotein: visualization and prioritization of genomic variants from human exome sequencing projects](https://doi.org/10.1093/bioinformatics/btz458) (Bioinformatics, Oxford Academic, Vol. 35(22), pp. 4803–4805, Nov 2019; 3rd author): client-side clinical genomics web app for exome VCF variant prioritization built at LIIGH–UNAM with Wellcome Sanger Institute.`,
    `- [On LP-Backed Stablecoin Issuance: A Formal Case Against the Pact xUSD Launch (ADR-47)](${SITE}/papers/xbacked-adr47-lp-backed-issuance.pdf) (xBacked Protocol Research, Feb 2022, 7 pp.): three impossibility results and divergence-loss insolvency analysis for LP-backed stablecoin minting.`,
    `- [Vault Looping: A Closed-Form Analysis of Recursive Leverage in Collateralized Stablecoin Protocols (ADR-46)](${SITE}/papers/xbacked-adr46-vault-looping.pdf) (xBacked Protocol Research, 2022, 7 pp.): closed-form geometric series leverage limit, zero net directional delta, and bidirectional liquidation thresholds.`,
    '',
    '## Contact',
    '',
    `- Email: ${EMAIL}`,
    ...PROFILES.map(({ name, url }) => `- ${name}: ${url}`),
    `- Ironman 70.3 results: ${IRONMAN}`,
    '- Open to AI integration and custom software projects for businesses (Mundo Cognitivo), as well as research and technical collaborations.',
    '',
  );

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
