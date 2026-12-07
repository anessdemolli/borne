'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { FiX } from 'react-icons/fi'
import Reveal, { SectionTitle } from './Reveal'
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
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <section id="menu" className="relative py-28 md:py-36 bg-forest-950 overflow-hidden">
      <Image
        src="/img/logo-emblem.png"
        alt=""
        width={900}
        height={1130}
        className="absolute -right-40 top-10 w-[600px] h-auto opacity-[0.03] pointer-events-none"
      />
      <div className="max-w-3xl mx-auto px-5 md:px-8 relative text-center">
        <SectionTitle eyebrow="Nga kuzhina jonë" title="Menyja" accent="jonë" />
        <Reveal delay={0.1}>
          <p className="text-[#F3EEE3]/55 leading-relaxed mb-12 max-w-xl mx-auto">
            Specialitete tradicionale, zgarë, sallata dhe ëmbëlsira të shtëpisë — të përgatitura çdo ditë me përkushtim.
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <button
            onClick={() => setOpen(true)}
            className="group relative inline-flex items-center gap-4 px-14 py-5 bg-gold text-forest-900 text-[12px] tracking-[0.35em] uppercase font-semibold overflow-hidden"
          >
            <span className="relative z-10">Shiko menynë</span>
            <span className="relative z-10 w-6 h-px bg-forest-900 group-hover:w-10 transition-all duration-300" />
            <div className="absolute inset-0 bg-gold-light translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </button>
        </Reveal>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[2000] bg-forest-900"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            role="dialog"
            aria-modal="true"
            aria-label="Menyja e plotë"
          >
            <button
              onClick={() => setOpen(false)}
              className="fixed top-5 right-5 md:top-8 md:right-8 z-10 w-12 h-12 rounded-full border border-gold/40 text-gold flex items-center justify-center hover:bg-gold hover:text-forest-900 transition-colors"
              aria-label="Mbyll menynë"
            >
              <FiX size={20} />
            </button>

            <div className="h-full overflow-y-auto overscroll-contain" data-lenis-prevent>
              <motion.div
                className="max-w-3xl mx-auto px-5 md:px-8 py-20 md:py-24"
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 20, opacity: 0 }}
                transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="text-center mb-14">
                  <Image src="/img/logo-emblem.png" alt="" width={56} height={70} className="mx-auto mb-6" />
                  <h2 className="font-serif text-5xl md:text-6xl font-light">
                    Menyja <span className="text-gold-gradient italic">e plotë</span>
                  </h2>
                  <div className="gold-line w-24 mx-auto mt-6" />
                </div>

                {categories.map(cat => (
                  <div key={cat} className="mb-14 last:mb-0">
                    <p className="eyebrow text-center mb-8">{cat}</p>
                    <ul className="divide-y divide-gold/10">
                      {menu[cat].map(item => (
                        <li key={item.name} className="py-5">
                          <div className="flex items-baseline gap-4">
                            <h3 className="font-serif text-2xl md:text-[28px] text-[#F3EEE3]">{item.name}</h3>
                            <span className="flex-1 border-b border-dotted border-gold/25 -translate-y-1" />
                            {item.tag && (
                              <span className="text-[9px] tracking-[0.25em] uppercase text-gold border border-gold/40 px-2 py-1 whitespace-nowrap">
                                {item.tag}
                              </span>
                            )}
                          </div>
                          <p className="text-[#F3EEE3]/50 text-sm mt-2">{item.desc}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}

                <p className="text-center text-[#F3EEE3]/40 text-sm mt-14">
                  Për çmimet dhe ofertat ditore na thirrni në{' '}
                  <a href={SITE.phoneHref} className="text-gold hover:underline">{SITE.phoneDisplay}</a>.
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
