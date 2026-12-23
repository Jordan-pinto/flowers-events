import type { Metadata } from 'next'
import Carte from '../../components/Carte'

export const metadata: Metadata = {
  title: 'Notre carte de cocktails',
  description:
    "La carte de Flowers Events : Dark 'n' Stormy, Pornstar Martini, London Mule, Aperol Spritz, Margarita, les grands classiques et les boissons sans alcool, servis par notre barman sur votre événement à Lyon.",
  alternates: { canonical: '/carte' },
}

export default function Page() {
  return <Carte />
}
