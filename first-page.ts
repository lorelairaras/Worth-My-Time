import { en } from './src/text/en'

/** Where the app lives. Search engines and link previews need the full address. */
export const address = 'https://lorelairaras.github.io/Worth-My-Time/'

export const description =
  'Compare two job offers in the Philippines by take-home pay after SSS, PhilHealth, Pag-IBIG and tax, work costs and travel time. Free, with no sign-up.'

/** `npm run preview-picture` draws it. The sizes must match the file. */
export const picture = {
  file: 'preview.png',
  width: 1200,
  height: 630,
  alt: 'Worth My Time PH. Is the new job worth your time? Sulit, a smiling sun with a clock face, stands between a house and an office, by a sign that reads SULIT.',
}

const safe = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')

const meta = (attrs: Record<string, string>) => ({ tag: 'meta', attrs })
const shared = (property: string, content: string | number) =>
  meta({ property: `og:${property}`, content: String(content) })

/** What search results and shared links show. */
export const headTags = [
  { tag: 'title', children: safe(en.title) },
  meta({ name: 'description', content: description }),
  // Language and colors change the address. Search engines list only the English page.
  { tag: 'link', attrs: { rel: 'canonical', href: address } },
  shared('type', 'website'),
  shared('site_name', 'Worth My Time PH'),
  shared('title', en.title),
  shared('description', description),
  shared('url', address),
  shared('image', address + picture.file),
  shared('image:width', picture.width),
  shared('image:height', picture.height),
  shared('image:alt', picture.alt),
  meta({ name: 'twitter:card', content: 'summary_large_image' }),
]

const { how } = en
const sections = [
  ...how.sections,
  [how.leftOutTitle, how.leftOut],
  [how.privacyTitle, en.intro.stays],
]

/**
 * What the page says before the app starts, for readers that do not run scripts.
 * It reuses the words of "How it works", and the app replaces all of it.
 */
export const firstPage = `<header class="top"><p class="wordmark"><img src="./icon.svg" alt="" width="36" height="36" />Worth My Time PH</p></header>
<main class="first-page">
<h1>${safe(en.intro.question)}</h1>
<p class="lead">${safe(description)}</p>
<p class="starting">The calculator is loading. If it does not appear, reload this page.</p>
<noscript><p>This calculator runs in your browser and needs JavaScript turned on.</p></noscript>
${sections.map(([title = '', text = '']) => `<h2>${safe(title)}</h2>\n<p>${safe(text)}</p>`).join('\n')}
</main>`
