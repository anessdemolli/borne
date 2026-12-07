'use client'

import Image from 'next/image'
import { FiInstagram, FiFacebook } from 'react-icons/fi'
import Reveal from './Reveal'
import { SITE } from './site'

export default function SocialSection() {
  return (
    <section id="social" className="relative py-28 md:py-36 bg-forest-700 overflow-hidden">
      <Image
        src="/img/logo-emblem.png"
        alt=""
        width={900}
        height={1130}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] max-w-none h-auto opacity-[0.06] pointer-events-none"
      />
      <div className="relative max-w-3xl mx-auto px-5 text-center">
        <Reveal><p className="eyebrow mb-5">{SITE.instagramHandle}</p></Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-serif text-5xl md:text-7xl font-light leading-tight">
            Momentet <span className="text-gold-gradient italic">te Pishat</span>
          </h2>
        </Reveal>
        <Reveal delay={0.2}><div className="gold-line w-24 mx-auto my-8" /></Reveal>
        <Reveal delay={0.25}>
          <p className="text-[#F3EEE3]/65 leading-relaxed mb-12">
            Pjatat e ditës, festat tona dhe ditët e bukura nën pisha — i ndajmë çdo ditë në rrjetet sociale.
            Bashkohuni me mbi 10 mijë ndjekës.
          </p>
        </Reveal>
        <Reveal delay={0.3} className="flex flex-col sm:flex-row gap-3 justify-center">
          <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-3 px-9 py-4 bg-gold text-forest-900 text-[11px] tracking-[0.25em] uppercase font-semibold hover:bg-gold-light transition-colors">
            <FiInstagram size={16} /> Instagram
          </a>
          <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-3 px-9 py-4 border border-gold/60 text-gold text-[11px] tracking-[0.25em] uppercase hover:bg-gold/10 transition-colors">
            <FiFacebook size={16} /> Facebook
          </a>
        </Reveal>
      </div>
    </section>
  )
}
