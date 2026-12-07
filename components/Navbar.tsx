'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { SITE, scrollTo, openBooking } from './site'

const navLinks = [
  { label: 'Rreth nesh', href: '#about' },
  { label: 'Menyja', href: '#menu' },
  { label: 'Ambienti', href: '#garden' },
  { label: 'Rezervo', href: '#booking' },
  { label: 'Kontakti', href: '#location' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
  }, [menuOpen])

  const go = (href: string) => {
    setMenuOpen(false)
    if (href === '#booking') openBooking()
    else scrollTo(href)
  }

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-500 ${scrolled ? 'py-2' : 'py-5'}`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.9 }}
      >
        <div
          className={`mx-4 md:mx-8 px-5 py-2 flex items-center justify-between transition-all duration-500 ${
            scrolled ? 'bg-forest-900/85 backdrop-blur-md border border-gold/15' : ''
          }`}
        >
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-3" aria-label="Te Pishat — kreu">
            <Image src="/img/logo-emblem.png" alt="" width={34} height={42} />
            <span className="font-serif text-xl tracking-[0.12em] text-gold-light">TE PISHAT</span>
          </button>

          <div className="hidden lg:flex items-center gap-9">
            {navLinks.map(link => (
              <button
                key={link.label}
                onClick={() => go(link.href)}
                className="text-[11px] tracking-[0.25em] text-[#F3EEE3]/70 hover:text-gold transition-colors uppercase relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </div>

          <a
            href={SITE.phoneHref}
            className="hidden lg:inline-block px-6 py-2.5 border border-gold text-gold text-[11px] tracking-[0.25em] uppercase hover:bg-gold hover:text-forest-900 transition-all duration-300"
          >
            {SITE.phoneDisplay}
          </a>

          <button
            className="lg:hidden flex flex-col gap-1.5 w-8 h-8 items-center justify-center z-[1001] relative"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Hap menynë"
          >
            <motion.span className="block w-6 h-px bg-gold" animate={menuOpen ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }} />
            <motion.span className="block w-4 h-px bg-gold ml-auto" animate={menuOpen ? { opacity: 0 } : { opacity: 1 }} />
            <motion.span className="block w-6 h-px bg-gold" animate={menuOpen ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }} />
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[999] bg-forest-900 flex flex-col items-center justify-center lg:hidden"
            initial={{ clipPath: 'circle(0% at calc(100% - 40px) 40px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 40px) 40px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 40px) 40px)' }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            <Image src="/img/logo-emblem.png" alt="" width={300} height={377} className="absolute opacity-[0.05] pointer-events-none" />
            <div className="flex flex-col items-center gap-7 relative z-10">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.label}
                  onClick={() => go(link.href)}
                  className="font-serif text-4xl text-[#F3EEE3] hover:text-gold transition-colors"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 + i * 0.07 }}
                >
                  {link.label}
                </motion.button>
              ))}
              <motion.a
                href={SITE.phoneHref}
                className="mt-4 px-10 py-4 border border-gold text-gold text-sm tracking-[0.3em] uppercase"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.5 }}
              >
                Thirr {SITE.phoneDisplay}
              </motion.a>
            </div>
            <div className="absolute bottom-10 flex gap-6 text-[#F3EEE3]/50 text-xs tracking-[0.3em] uppercase">
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
              <span>•</span>
              <a href={SITE.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
