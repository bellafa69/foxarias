import Image from 'next/image'
import Link from 'next/link'
import Footer from '@/components/Footer'
import DispatchStudy from '@/components/dispatch/DispatchStudy'
import s from './HomeDraft.module.css'
import {
  ABOUT, CADENCE, CREATIVE, EMAIL, FCC, HERO, INSTAGRAM, LINKEDIN, PRODUCT, SENTRI, TANDEM, WRITING, type Meta,
} from './content'

// Product-first homepage draft. Order: introduction with jump links, product
// work (FCC lead, Cadence, Sentri), creative work (Tandem, writing), about
// and contact. Content lives in ./content.ts.

function MetaRow({ meta }: { meta: Meta }) {
  return (
    <div className={s.meta}>
      <h3 className={s.metaTitle}>{meta.title}</h3>
      <span>{meta.role}</span>
      <span>{meta.context}</span>
      {meta.status && <span className={s.status}>{meta.status}</span>}
    </div>
  )
}

function More({ href, text }: { href: string; text: string }) {
  return <Link className={s.more} href={href}>{text} <span aria-hidden>→</span></Link>
}

export default function HomeDraft() {
  return (
    <main className={s.page}>
      <header className={s.header}>
        <Link href="/preview/home" className={s.logo}>FOX ARIAS</Link>
        <a className={s.headerEmail} href={`mailto:${EMAIL}`}>{EMAIL}</a>
      </header>

      <section className={s.hero} aria-labelledby="hero-h">
        <h1 id="hero-h" className={s.headline}>{HERO.headline}</h1>
        <p className={s.intro}>{HERO.intro}</p>
        <nav className={s.jumps} aria-label="Jump to work">
          <a href={`#${PRODUCT.id}`}>{PRODUCT.label} <span aria-hidden>↓</span></a>
          <a href={`#${CREATIVE.id}`}>{CREATIVE.label} <span aria-hidden>↓</span></a>
        </nav>
      </section>

      {/* ── Product ─────────────────────────────────────────────────── */}
      <section id={PRODUCT.id} className={s.section} aria-labelledby="product-h">
        <div className={s.sectionHead}>
          <span className={s.sectionNum}>01</span>
          <h2 id="product-h" className={s.sectionTitle}>{PRODUCT.heading}</h2>
        </div>

        <article className={s.project}>
          <MetaRow meta={FCC.meta} />
          <DispatchStudy />
          <More href={FCC.link.href} text={FCC.link.text} />
        </article>

        <article className={s.project}>
          <MetaRow meta={CADENCE.meta} />
          <div className={s.stage}>
            <Image src={CADENCE.image.src} alt={CADENCE.image.alt} width={CADENCE.image.width} height={CADENCE.image.height} sizes="1280px" className={`${s.ui} ${s.onDesk}`} />
            <Image src={CADENCE.phoneImage.src} alt={CADENCE.phoneImage.alt} width={CADENCE.phoneImage.width} height={CADENCE.phoneImage.height} sizes="100vw" className={`${s.ui} ${s.onPhone}`} />
          </div>
          <p className={s.caption}>{CADENCE.caption}</p>
          <More href={CADENCE.link.href} text={CADENCE.link.text} />
        </article>

        <article className={`${s.project} ${s.small}`}>
          <div className={s.smallMedia}>
            <Image src={SENTRI.image.src} alt={SENTRI.image.alt} width={SENTRI.image.width} height={SENTRI.image.height} sizes="(max-width: 1023px) 100vw, 640px" className={s.img} />
          </div>
          <div className={s.smallText}>
            <MetaRow meta={SENTRI.meta} />
            <p className={s.caption}>{SENTRI.caption}</p>
          </div>
        </article>
      </section>

      {/* ── Creative ────────────────────────────────────────────────── */}
      <section id={CREATIVE.id} className={s.section} aria-labelledby="creative-h">
        <div className={s.sectionHead}>
          <span className={s.sectionNum}>02</span>
          <h2 id="creative-h" className={s.sectionTitle}>{CREATIVE.heading}</h2>
        </div>

        <article className={s.project}>
          <MetaRow meta={TANDEM.meta} />
          <div className={s.editorial}>
            <Image src={TANDEM.image.src} alt={TANDEM.image.alt} width={TANDEM.image.width} height={TANDEM.image.height} sizes="(max-width: 1023px) 100vw, 900px" className={s.img} />
          </div>
          <p className={s.caption}>{TANDEM.caption}</p>
          <More href={TANDEM.link.href} text={TANDEM.link.text} />
        </article>

        <div className={s.writing}>
          <h3 className={s.writingHead}>{WRITING.heading}</h3>
          <ul>
            {WRITING.items.map(w => (
              <li key={w.url}>
                <a href={w.url} target="_blank" rel="noopener noreferrer">
                  <span className={s.wTitle}>{w.title}</span>
                  <span className={s.wPub}>{w.publication} <span aria-hidden>↗</span></span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── About ───────────────────────────────────────────────────── */}
      <section id="about" className={s.section} aria-labelledby="about-h">
        <div className={s.sectionHead}>
          <span className={s.sectionNum}>03</span>
          <h2 id="about-h" className={s.sectionTitle}>{ABOUT.heading}</h2>
        </div>
        <div className={s.about}>
          <p className={s.aboutLead}>{ABOUT.lead}</p>
          <div className={s.aboutSide}>
            <p>{ABOUT.body}</p>
            <div className={s.links}>
              <a href={`mailto:${EMAIL}`} className={s.underline}>{EMAIL}</a>
              <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">Instagram</a>
            </div>
            <dl className={s.upTo}>
              {ABOUT.upTo.map(u => (
                <div key={u.label}><dt>{u.label}</dt><dd>{u.value}</dd></div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
