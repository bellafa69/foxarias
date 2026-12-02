import type { Metadata } from 'next'
import HomeDraft from '@/components/home-draft/HomeDraft'

// Draft of a product-first homepage, for review. Not linked from the site and
// kept out of search. The live homepage (app/page.tsx) is unchanged.
export const metadata: Metadata = {
  title: 'Fox Arias · Homepage draft',
  robots: { index: false, follow: false },
}

export default function HomeDraftPage() {
  return <HomeDraft />
}
