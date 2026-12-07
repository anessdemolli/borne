'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { SectionTitle } from './Reveal'
import { SITE } from './site'

// Sample menu — update names to match the restaurant's actual menu.
const menu: Record<string, { name: string; desc: string; tag?: string }[]> = {
  'Specialitete': [
    { name: 'Tavë kosi', desc: 'Mish qengji i pjekur në furrë me kos dhe vezë', tag: 'Specialitet' },
    { name: 'Flija', desc: 'E përgatitur tradicionalisht nën saç, me kos ose mjaltë', tag: 'Tradicionale' },
    { name: 'Tavë dheu', desc: 'Mish viçi me perime, e pjekur ngadalë në enë balte' },
    { name: 'Pite shtëpie', desc: 'Me mish, djathë ose spinaq, si te gjyshja' },
  ],
  'Zgara': [
    { name: 'Qebapa', desc: 'Me bukë shtëpie, qepë dhe ajvar', tag: 'Më e kërkuara' },
    { name: 'Pljeskavicë', desc: 'E mbushur me kaçkavall, me patate të skuqura' },
    { name: 'Mish i përzier', desc: 'Pjatë zgare për familje — qebapa, sudzhuk, bërxolla, krahë pule' },
    { name: 'Biftek viçi', desc: 'Me salcë kërpudhash dhe perime në zgarë' },
  ],
  'Sallata & Meze': [
    { name: 'Sallatë shope', desc: 'Domate, kastravec, speca dhe djathë i bardhë' },
    { name: 'Sallatë Te Pishat', desc: 'Sallatë e shtëpisë me pulë në zgarë', tag: 'E shtëpisë' },
    { name: 'Pjatë meze', desc: 'Djathëra, suxhuk, ullinj, ajvar dhe speca të mbushur' },
    { name: 'Speca me maja', desc: 'Speca të pjekur me maja dhe hudhër' },
  ],
  'Ëmbëlsira': [
    { name: 'Trileçe', desc: 'Me karamel, e përgatitur çdo ditë', tag: 'Favoritja' },
    { name: 'Bakllava', desc: 'Me arra dhe sherbet, sipas recetës familjare' },
    { name: 'Hallvë me miell', desc: 'E ngrohtë, me arra' },
  ],
}

const categories = Object.keys(menu)

export default function MenuSection() {
  const [active, setActive] = useState(categories[0])

  return (
    <section id="menu" className="relative py-28 md:py-36 bg-forest-950 overflow-hidden">
      <Image
        src="/img/logo-emblem.png"
        alt=""
        width={900}
        height={1130}
        className="absolute -right-40 top-20 w-[600px] h-auto opacity-[0.03] pointer-events-none"
      />
      <div className="max-w-4xl mx-auto px-5 md:px-8 relative">
        <SectionTitle eyebrow="Nga kuzhina jonë" title="Menyja" accent="jonë" />

        <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-14">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2.5 text-[11px] tracking-[0.22em] uppercase border transition-all duration-300 ${
                active === cat
                  ? 'bg-gold text-forest-900 border-gold font-semibold'
                  : 'border-gold/25 text-[#F3EEE3]/60 hover:border-gold hover:text-gold'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="panel px-6 md:px-14 py-10 md:py-14 relative">
          <div className="absolute top-3 left-3 right-3 bottom-3 border border-gold/10 pointer-events-none" />
          <AnimatePresence mode="wait">
            <motion.ul
              key={active}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="divide-y divide-gold/10"
            >
              {menu[active].map(item => (
                <li key={item.name} className="py-6 first:pt-0 last:pb-0">
                  <div className="flex items-baseline gap-4">
                    <h3 className="font-serif text-2xl md:text-[28px] text-[#F3EEE3]">{item.name}</h3>
                    <span className="flex-1 border-b border-dotted border-gold/25 translate-y-[-4px]" />
                    {item.tag && (
                      <span className="text-[9px] tracking-[0.25em] uppercase text-gold border border-gold/40 px-2 py-1 whitespace-nowrap">
                        {item.tag}
                      </span>
                    )}
                  </div>
                  <p className="text-[#F3EEE3]/50 text-sm mt-2">{item.desc}</p>
                </li>
              ))}
            </motion.ul>
          </AnimatePresence>
        </div>

        <p className="text-center text-[#F3EEE3]/40 text-sm mt-10">
          Menyja e plotë dhe çmimet në restorant — ose na shkruani në{' '}
          <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">
            Instagram
          </a>
          .
        </p>
      </div>
    </section>
  )
}
