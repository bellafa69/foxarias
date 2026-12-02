'use client'

import { useEffect, useState } from 'react'
import Footer from '@/components/Footer'
import { LOGISTICS_CONTENT } from '@/components/siteContent'
import LogisticsHeader from './LogisticsHeader'
import LogisticsHero, { LogisticsIntro } from './LogisticsHero'
import DispatchStudy from '@/components/dispatch/DispatchStudy'
import ProblemAccordion from './ProblemAccordion'

// Dark at every width: the site flips to a light scheme below 1024px, so this
// page pins the dark tokens on its own wrapper.
const darkTokens = {
  '--site-bg': '#000000',
  '--site-fg': '#ffffff',
  '--site-fg-muted': 'rgba(255, 255, 255, 0.5)',
  backgroundColor: '#000000',
  color: '#ffffff',
} as React.CSSProperties

// Module-scoped: survives client-side navigation away from and back to this
// page, but resets on a reload, so a reload always replays the entrance.
let playedThisSession = false

// Entrance: only the hero text moves (see LogisticsHero), in under 900 ms.
// The header and the dispatch example are shown immediately and never move on
// their own. Reduced motion and coming back within the same visit skip the
// entrance.
export default function LogisticsLanding() {
  const [ready, setReady] = useState(false)
  const [instant, setInstant] = useState(false)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const skip = reduced || playedThisSession
    setInstant(skip)
    setReady(true)
    playedThisSession = true
  }, [])

  return (
    <main className="lg-page" style={darkTokens}>
      <LogisticsHeader content={LOGISTICS_CONTENT} />
      <LogisticsHero content={LOGISTICS_CONTENT} ready={ready} instant={instant} />
      {/* Lead visual: the dispatch design study, opening on the conflict. No
          autoplay. The old five-screen slideshow (LogisticsSlideshow) is kept
          in the repo but no longer used here. */}
      <div className="lg-lead">
        <DispatchStudy id="dispatch" />
      </div>
      <LogisticsIntro content={LOGISTICS_CONTENT} />
      <ProblemAccordion />
      <Footer />
    </main>
  )
}
