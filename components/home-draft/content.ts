// Product-first homepage draft (/preview/home). Every title, caption, asset
// and link on the draft lives here. DRAFT copy is marked; Isabella edits.

export const EMAIL = 'isabella@foxarias.com'
export const LINKEDIN = 'https://www.linkedin.com/in/isabella-fox-arias-20b1a0145/'
export const INSTAGRAM = 'https://www.instagram.com/bellafoxarias/'

export const HERO = {
  headline: 'I design software for the people who use it every day.',
  intro: 'I’m Isabella Fox Arias, an independent product designer based in Barcelona. I work with teams on complex software, from fleet operations to event management. My creative practice spans art direction, digital design and editorial.',
}

export const PRODUCT = {
  id: 'product',
  label: 'Product work',
  heading: 'Product & systems design',
}

export const CREATIVE = {
  id: 'creative',
  label: 'Creative work',
  heading: 'Creative direction & editorial',
}

export interface Meta { title: string; role: string; context: string; status?: string }

// Lead project. The visual is the shared DispatchStudy component, whose own
// caption lives in components/dispatch/data.ts.
export const FCC = {
  meta: { title: 'Fleet Cost & Care', role: 'Lead product designer', context: 'Client work · Fox Arias' } as Meta,
  link: { href: '/logistics', text: 'Read how I approach fleet and logistics software' },
}

export const CADENCE = {
  meta: { title: 'Event Cadence', role: 'Senior product designer, sole designer', context: 'In-house · 2019–2026' } as Meta,
  image: { src: '/images/cadence/Cadence - Device - 01.png', width: 1927, height: 1271, alt: 'A contact profile in Cadence with an engagement timeline running from 2020 to 2026 above a list of past meetings and events' },
  // Phone crop of the same screen: the timeline and its totals.
  phoneImage: { src: '/images/cadence/cadence-timeline-crop.webp', width: 1188, height: 419, alt: 'Cadence engagement timeline from 2020 to 2026 with totals for all, year-to-date, upcoming and previous engagements' },
  // DRAFT caption: confirm the organiser's task in your own words.
  caption: 'I designed Cadence’s engagement timeline, so an event team can see every meeting with a key contact, across years of congresses, in one view.',
  link: { href: '/work/cadence', text: 'Event Cadence project' },
}

export const SENTRI = {
  meta: { title: 'Sentri', role: 'Lead product designer', context: 'Client work · 2025', status: 'Not shipped' } as Meta,
  image: { src: '/images/Sentri/Sentri - 01.png', width: 2814, height: 2064, alt: 'Three phone screens from Sentri: today’s alerts, an animal profile with vital signs, and a list of monitored animals' },
  caption: 'A monitoring app for a veterinary tech product: alerts, vital signs and each animal’s profile on one phone.',
}

export const TANDEM = {
  meta: { title: 'Tandem Magazine', role: 'Co-founder and co-editor', context: 'Independent publication · 2025–present' } as Meta,
  image: { src: '/images/Tandem - Case Study/Tandem 3.png', width: 1786, height: 1452, alt: 'Tandem spreads: interview openings with Jennifer Higgie and Konstantina Krikzoni, an issue cover and pull quotes' },
  // DRAFT caption: premise + contribution. Rewrite in your voice.
  caption: 'Tandem is an arts magazine that reads contemporary art across history. I co-founded it with Dr. Eliza Goodpasture and co-edit it, interviewing artists and shaping each issue.',
  link: { href: '/work/tandem', text: 'Tandem project' },
}

export const WRITING = {
  heading: 'Selected writing',
  items: [
    { title: 'How Painter Anthony Cudahy Finds Intimacy in the Mundane', publication: 'Interview Magazine', url: 'https://www.interviewmagazine.com/art/how-painter-anthony-cudahy-finds-intimacy-in-the-mundane' },
    { title: 'For Eimear Walshe, There Are No ‘Goodies or Baddies’', publication: 'OFFICE Magazine', url: 'https://officemagazine.net/eimear-walshe-there-are-no-goodies-or-baddies' },
    { title: 'In Photos: Barcelona’s ‘Daring and Ecstatic’ Queer Latinx Club Night', publication: 'Dazed', url: 'https://www.dazeddigital.com/art-photography/article/62111/1/in-photos-the-queer-latinx-joy-of-barcelonas-latineo' },
  ],
}

export const ABOUT = {
  heading: 'About',
  // Moved from the current homepage introduction.
  lead: 'My work often starts with a question, develops through research, and takes form through design or writing.',
  // DRAFT: ways to engage.
  body: 'I’m based in Barcelona and work with teams remotely. Clients bring me in as a fractional product lead, for a defined project or consultancy, or alongside an agency or studio.',
  upTo: [
    { label: 'Reading', value: 'Babel by R.F. Kuang' },
    { label: 'Painting', value: 'The Heroines Journey' },
    { label: 'Writing', value: 'Painter Jess Allen’s Shadows' },
  ],
}
