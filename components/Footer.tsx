'use client'

import Image from 'next/image'
import { FiInstagram, FiFacebook, FiPhone, FiMail } from 'react-icons/fi'
import { SITE, scrollTo } from './site'

const links = [
  { label: 'Rreth nesh', href: '#about' },
  { label: 'Menyja', href: '#menu' },
  { label: 'Ambienti', href: '#garden' },
  { label: 'Rezervo', href: '#booking' },
  { label: 'Kontakti', href: '#location' },
]

export default function Footer() {
  return (
    <footer className="relative bg-forest-950 border-t border-gold/15">
      <div className="max-w-6xl mx-auto px-5 md:px-8 pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          <div>
            <Image src="/img/logo-full.png" alt="Te Pishat Restaurant" width={200} height={131} className="mb-6" />
            <p className="text-[#F3EEE3]/45 text-sm leading-relaxed max-w-xs">{SITE.bio}</p>
          </div>

          <div>
            <p className="eyebrow mb-6">Navigimi</p>
            <div className="flex flex-col gap-3">
              {links.map(l => (
                <button key={l.label} onClick={() => scrollTo(l.href)} className="text-left text-[#F3EEE3]/50 text-sm hover:text-gold transition-colors">
                  {l.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="eyebrow mb-6">Kontakti</p>
            <div className="flex flex-col gap-3 text-sm text-[#F3EEE3]/55">
              <p>Restaurant “Te Pishat”<br />{SITE.address}, {SITE.country}</p>
              <a href={SITE.phoneHref} className="flex items-center gap-2 hover:text-gold transition-colors"><FiPhone size={14} /> {SITE.phoneDisplay}</a>
              <a href={`mailto:${SITE.email}`} className="flex items-center gap-2 hover:text-gold transition-colors break-all"><FiMail size={14} /> {SITE.email}</a>
            </div>
            <div className="flex gap-3 mt-6">
              {[
                { icon: <FiInstagram size={17} />, href: SITE.instagram, label: 'Instagram' },
                { icon: <FiFacebook size={17} />, href: SITE.facebook, label: 'Facebook' },
              ].map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                  className="w-10 h-10 rounded-full border border-gold/25 text-gold/80 flex items-center justify-center hover:bg-gold hover:text-forest-900 transition-colors">
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="gold-line mb-8" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-[#F3EEE3]/30 text-xs tracking-wider">
          <p>© {new Date().getFullYear()} Restaurant Te Pishat. Të gjitha të drejtat e rezervuara.</p>
          <p>{SITE.address}, {SITE.country}</p>
        </div>
      </div>
    </footer>
  )
}
