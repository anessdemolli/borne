'use client'

import Image from 'next/image'
import Reveal from './Reveal'
import { SITE, scrollTo } from './site'

const values = [
  { title: 'Familjar', text: 'Një vend ku familja, miqtë dhe fëmijët ndihen si në shtëpi.' },
  { title: 'Me përkushtim', text: 'Specialitete të përgatitura me kujdes, çdo ditë të freskëta.' },
  { title: 'Çmime të drejta', text: 'Çmimet më konkurruese, pa kompromis në cilësi.' },
]

export default function AboutSection() {
  return (
    <section id="about" className="relative py-28 md:py-36 bg-forest-900 overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        {/* Emblem panel */}
        <Reveal className="relative">
          <div className="relative aspect-[4/5] bg-forest-700 flex items-center justify-center overflow-hidden">
            <Image src="/img/logo-emblem.png" alt="" width={900} height={1130} className="absolute w-[160%] max-w-none opacity-[0.07]" />
            <Image src="/img/logo-full.png" alt="Te Pishat Restaurant" width={834} height={548} className="relative w-3/4 h-auto" />
            <div className="absolute top-5 left-5 w-14 h-14 border-t border-l border-gold/50" />
            <div className="absolute bottom-5 right-5 w-14 h-14 border-b border-r border-gold/50" />
          </div>
        </Reveal>

        <div>
          <Reveal><p className="eyebrow mb-6">Rreth nesh</p></Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-serif text-5xl md:text-6xl font-light leading-tight mb-8">
              Shije shtëpie, <span className="text-gold-gradient italic">në mes të natyrës</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}><div className="gold-line w-16 mb-8" /></Reveal>
          <Reveal delay={0.25}>
            <p className="font-serif text-2xl italic text-gold-light/90 leading-snug mb-6">&ldquo;{SITE.bio}&rdquo;</p>
          </Reveal>
          <Reveal delay={0.3}>
            <p className="text-[#F3EEE3]/60 leading-relaxed text-[15px] mb-10">
              Te Pishat është një restorant familjar në Novolan të Vushtrrisë, i rrethuar nga pishat. Këtu takohen
              shijet tradicionale me ajrin e pastër dhe mikpritjen e vërtetë — për një drekë të qetë, një darkë me
              familjen apo një festë që mbahet mend.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={0.35 + i * 0.08} className="border-l border-gold/30 pl-4">
                <p className="font-serif text-2xl text-gold mb-1">{v.title}</p>
                <p className="text-[13px] text-[#F3EEE3]/50 leading-relaxed">{v.text}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.6}>
            <button
              onClick={() => scrollTo('#menu')}
              className="group flex items-center gap-4 text-gold text-[11px] tracking-[0.3em] uppercase hover:gap-6 transition-all"
            >
              Shiko menynë <span className="w-8 h-px bg-gold group-hover:w-12 transition-all" />
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
