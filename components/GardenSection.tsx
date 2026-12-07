'use client'

import Image from 'next/image'
import { GiPineTree, GiPartyPopper, GiCookingPot } from 'react-icons/gi'
import Reveal, { SectionTitle } from './Reveal'
import { scrollTo } from './site'

const features = [
  {
    icon: <GiPineTree size={26} />,
    title: 'Terasa nën pisha',
    desc: 'Ulu jashtë, në hije të pishave, me ajër të pastër dhe hapësirë për të gjithë familjen.',
  },
  {
    icon: <GiPartyPopper size={26} />,
    title: 'Festa familjare',
    desc: 'Ditëlindje, fejesa, synetia apo darka me shoqëri — ne kujdesemi për çdo detaj.',
  },
  {
    icon: <GiCookingPot size={26} />,
    title: 'Gatim i freskët',
    desc: 'Specialitete të përgatitura me përkushtim, nga produkte të freskëta vendore.',
  },
]

export default function GardenSection() {
  return (
    <section id="garden" className="relative py-28 md:py-36 bg-forest-800 overflow-hidden">
      <div className="absolute inset-0">
        <Image src="/img/garden-pines.jpg" alt="" fill className="object-cover blur-[5px] opacity-25 scale-110" />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-800 via-forest-800/60 to-forest-800" />
      </div>
      <div className="max-w-6xl mx-auto px-5 md:px-8 relative">
        <SectionTitle eyebrow="Ambienti" title="Nën hijen e" accent="pishave" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-8 mb-16">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.1} className="group panel text-center px-6 py-10 hover:border-gold/40 transition-colors">
              <div className="w-14 h-14 rounded-full border border-gold/40 text-gold flex items-center justify-center mx-auto mb-6 group-hover:bg-gold group-hover:text-forest-900 transition-colors">
                {f.icon}
              </div>
              <h3 className="font-serif text-2xl mb-3">{f.title}</h3>
              <p className="text-[#F3EEE3]/55 text-sm leading-relaxed">{f.desc}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="text-center">
          <button
            onClick={() => scrollTo('#booking')}
            className="px-12 py-4 border border-gold text-gold text-[11px] tracking-[0.3em] uppercase hover:bg-gold hover:text-forest-900 transition-all"
          >
            Organizo festën tënde
          </button>
        </Reveal>
      </div>
    </section>
  )
}
