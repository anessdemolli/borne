'use client'

import { FiMapPin, FiPhone, FiMail, FiInstagram } from 'react-icons/fi'
import Reveal, { SectionTitle } from './Reveal'
import { SITE } from './site'

const q = encodeURIComponent(SITE.mapsQuery)

export default function LocationSection() {
  const cards = [
    { icon: <FiMapPin size={18} />, label: 'Adresa', main: 'Restaurant “Te Pishat”', sub: `${SITE.address}, ${SITE.country}`, href: `https://www.google.com/maps/search/?api=1&query=${q}` },
    { icon: <FiPhone size={18} />, label: 'Rezervime', main: SITE.phoneDisplay, sub: 'Na telefononi çdo ditë', href: SITE.phoneHref },
    { icon: <FiMail size={18} />, label: 'Email', main: SITE.email, sub: 'Për festa dhe evente', href: `mailto:${SITE.email}` },
    { icon: <FiInstagram size={18} />, label: 'Instagram', main: SITE.instagramHandle, sub: 'Na ndiqni për të rejat', href: SITE.instagram },
  ]

  return (
    <section id="location" className="relative py-28 md:py-36 bg-forest-950 overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <SectionTitle eyebrow="Na gjeni" title="Lokacioni" accent="& kontakti" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Reveal className="relative h-[420px] border border-gold/20 overflow-hidden">
            <iframe
              src={`https://maps.google.com/maps?q=${q}&output=embed`}
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'grayscale(0.4) sepia(0.25) brightness(0.85)' }}
              allowFullScreen
              loading="lazy"
              title="Lokacioni i Restaurant Te Pishat"
            />
          </Reveal>

          <div className="flex flex-col gap-4">
            {cards.map((c, i) => (
              <Reveal key={c.label} delay={0.1 + i * 0.08}>
                <a
                  href={c.href}
                  target={c.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="group panel flex items-start gap-4 p-6 hover:border-gold/40 transition-colors"
                >
                  <div className="w-10 h-10 rounded-full border border-gold/30 text-gold flex items-center justify-center flex-shrink-0 group-hover:bg-gold group-hover:text-forest-900 transition-colors">
                    {c.icon}
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] tracking-[0.3em] text-gold/70 uppercase mb-1.5">{c.label}</p>
                    <p className="text-[#F3EEE3]/90 text-[15px] font-medium break-words">{c.main}</p>
                    <p className="text-[#F3EEE3]/45 text-sm">{c.sub}</p>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
