import type { APIRoute } from 'astro';
import { getPosts, LANGS, ogRoute, postSlug, UI, type Lang } from '@/i18n';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { tagHex } from '@/lib/tags';

/**
 * Build-time Open Graph images, one per route.
 *
 * The site previously pointed og:image at /og-image.png, which did not exist —
 * the SPA catch-all answered it with HTML, so every share preview was broken.
 * Rendering here means each post gets a preview carrying its own title instead
 * of a single generic card.
 *
 * The card is the site's own palette and type: near-white stock, serif title,
 * mono metadata, tags in the same four colours they wear on the site. The red
 * colophon band across the foot is what carries it in a feed — an all-white
 * card at thumbnail size reads as a blank rectangle.
 */

const PAPER = '#FCFCFA';
const INK = '#1A1A1A';
const ACCENT = '#C5221F';
const MUTED = '#6B6B70';
/** White dimmed against the red band, the counterpart of MUTED on paper. */
const BAND_MUTED = '#F3C9C8';

// Read from the project root, not import.meta.url: this module is bundled into
// dist/.prerender during the build, so a relative URL would resolve there. The
// fonts stay out of the client bundle — they are only ever used at build time.
const fontDir = join(process.cwd(), 'src/assets/fonts');
const regular = readFileSync(join(fontDir, 'SourceSerif4-Regular.ttf'));
const bold = readFileSync(join(fontDir, 'SourceSerif4-Bold.ttf'));
const mono = readFileSync(join(fontDir, 'IBMPlexMono-Regular.ttf'));

const SERIF = 'Source Serif 4';
const MONO = 'IBM Plex Mono';
const SITE = 'diegosaid.com';
/** The brand. */
const AUTHOR = 'Diego Anaya';

interface Card {
  title: string;
  subtitle: string;
  /** Plain mono kicker, for cards that have no tags to show. */
  kicker?: string;
  /** Post tags, each in the colour it carries on the site. */
  tags?: string[];
  /**
   * Left half of the colophon band. Omitted on the home card, whose title is
   * already the name — the band would only repeat it.
   */
  byline?: string;
}

const HOME_CARD: Record<Lang, Pick<Card, 'kicker' | 'subtitle'>> = {
  es: {
    kicker: 'IA y sistemas dentro de negocios',
    subtitle:
      'Construyo agentes de IA, integraciones y software a la medida para negocios reales. Ensayos, investigación aplicada y notas de campo.',
  },
  en: {
    kicker: 'AI & systems inside businesses',
    subtitle:
      'I build AI agents, integrations, and custom software inside real businesses. Essays, applied research, and field notes.',
  },
};

const CV_CARD: Record<Lang, Pick<Card, 'kicker' | 'subtitle'>> = {
  es: {
    kicker: 'CV',
    subtitle:
      'Mundo Cognitivo, CAM Grupo, Century 21 CAM Grupo, CANACO Vallarta, Oracle Cloud, DeFi en Algorand y genómica clínica.',
  },
  en: {
    kicker: 'CV',
    subtitle:
      'Mundo Cognitivo, CAM Grupo, Century 21 CAM Grupo, CANACO Vallarta, Oracle Cloud, DeFi on Algorand, and clinical genomics.',
  },
};

const PAPERS_CARD: Record<Lang, Pick<Card, 'kicker' | 'subtitle'>> = {
  es: {
    kicker: 'Publicaciones y preprints',
    subtitle:
      'Preprints técnicos con DOI, artículos revisados por pares (Bioinformatics) e investigación de protocolos en industria (xBacked).',
  },
  en: {
    kicker: 'Publications & preprints',
    subtitle:
      'Technical preprints with DOIs, peer-reviewed articles (Bioinformatics), and industry protocol research (xBacked).',
  },
};

async function cardsFor(lang: Lang): Promise<Array<{ route: string; card: Card }>> {
  const posts = await getPosts(lang);
  return [
    {
      route: ogRoute('index', lang),
      card: { ...HOME_CARD[lang], title: AUTHOR },
    },
    {
      route: ogRoute('cv', lang),
      card: { ...CV_CARD[lang], title: AUTHOR },
    },
    {
      route: ogRoute('papers', lang),
      card: { ...PAPERS_CARD[lang], title: UI[lang].papers, byline: AUTHOR },
    },
    {
      route: ogRoute('blog', lang),
      card: {
        title: UI[lang].writing,
        subtitle: UI[lang].writingDescription,
        byline: AUTHOR,
      },
    },
    ...posts.map((post) => ({
      route: ogRoute(`blog/${postSlug(post)}`, lang),
      card: {
        tags: post.data.tags.slice(0, 3),
        title: post.data.title,
        subtitle: post.data.subtitle,
        byline: AUTHOR,
      },
    })),
  ];
}

export async function getStaticPaths() {
  const cards = (await Promise.all(LANGS.map(cardsFor))).flat();
  return cards.map(({ route, card }) => ({ params: { route }, props: { card } }));
}

/** Satori takes React-shaped objects; building them by hand avoids a JSX runtime. */
function h(type: string, props: Record<string, unknown>, ...children: unknown[]) {
  const kids = children.filter((child) => child !== null && child !== undefined);
  return { type, props: { ...props, children: kids.length === 1 ? kids[0] : kids } };
}

/**
 * Satori has no text-overflow, so an over-long subtitle would push the title
 * block into the band. Trim on a word boundary instead. The cap clears every
 * subtitle the collection currently holds (the longest is 188 characters); it
 * is a guard against a future one, not a design element.
 */
function clamp(text: string, max: number) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > 0 ? cut.slice(0, lastSpace) : cut).replace(/[.,;:]$/, '')}…`;
}

const monoBand = { fontFamily: MONO, fontSize: '23px', letterSpacing: '0.06em' };

/** Longer titles step down so three lines still clear the band. */
function titleSize(title: string) {
  if (title.length > 46) return 60;
  if (title.length > 30) return 68;
  return 80;
}

const eyebrowText = {
  fontFamily: MONO,
  fontSize: '21px',
  letterSpacing: '0.14em',
  textTransform: 'uppercase',
};

/** Tags keep their own colours; a plain kicker takes the accent. */
function eyebrow({ kicker, tags }: Card) {
  const row = (children: unknown[]) =>
    h('div', { style: { display: 'flex', marginBottom: '30px' } }, ...children);

  if (tags?.length) {
    return row(
      tags.flatMap((tag, i) => [
        i > 0
          ? h(
              'div',
              { style: { display: 'flex', ...eyebrowText, color: MUTED, padding: '0 14px' } },
              '·',
            )
          : null,
        h('div', { style: { display: 'flex', ...eyebrowText, color: tagHex(i) } }, tag),
      ]),
    );
  }

  if (kicker) {
    return row([h('div', { style: { display: 'flex', ...eyebrowText, color: ACCENT } }, kicker)]);
  }

  return null;
}

function template(card: Card) {
  const { title, subtitle, byline } = card;
  return h(
    'div',
    {
      style: {
        width: '1200px',
        height: '630px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        backgroundColor: PAPER,
        color: INK,
        fontFamily: SERIF,
      },
    },

    // Masthead rule: a hairline of accent along the very top edge, so the card
    // is bracketed in burgundy even where a client crops the foot away.
    h('div', { style: { display: 'flex', height: '8px', backgroundColor: ACCENT } }),

    h(
      'div',
      {
        style: {
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          justifyContent: 'center',
          padding: '0 84px',
        },
      },
      eyebrow(card),
      h(
        'div',
        {
          style: {
            display: 'flex',
            fontSize: `${titleSize(title)}px`,
            fontWeight: 700,
            lineHeight: 1.12,
            letterSpacing: '-0.021em',
          },
        },
        title,
      ),
      h(
        'div',
        {
          style: {
            display: 'flex',
            fontSize: '29px',
            color: MUTED,
            lineHeight: 1.45,
            marginTop: '26px',
          },
        },
        clamp(subtitle, 200),
      ),
    ),

    // Colophon band.
    h(
      'div',
      {
        style: {
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '104px',
          padding: '0 84px',
          backgroundColor: ACCENT,
        },
      },
      // With a byline the name sets in serif and the domain trails it in mono,
      // the way the site pairs them. Without one the domain takes the slot and
      // keeps the mono it wears everywhere else.
      byline
        ? h('div', { style: { display: 'flex', fontSize: '27px', color: PAPER } }, byline)
        : h('div', { style: { display: 'flex', ...monoBand, color: PAPER } }, SITE),
      byline
        ? h('div', { style: { display: 'flex', ...monoBand, color: BAND_MUTED } }, SITE)
        : null,
    ),
  );
}

export const GET: APIRoute = async ({ props }) => {
  const svg = await satori(template(props.card as Card) as never, {
    width: 1200,
    height: 630,
    fonts: [
      { name: SERIF, data: regular, weight: 400, style: 'normal' },
      { name: SERIF, data: bold, weight: 700, style: 'normal' },
      { name: MONO, data: mono, weight: 400, style: 'normal' },
    ],
  });

  const png = new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();

  return new Response(new Uint8Array(png), {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
};
