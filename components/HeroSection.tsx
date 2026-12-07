'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { HiArrowDown } from 'react-icons/hi'
import { SITE, scrollTo } from './site'

export default function HeroSection() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-forest-900 flex items-center justify-center">
      {/* Pine garden photo, softened into atmosphere */}
      <div className="absolute inset-0 scale-110">
        <Image src="/img/garden-pines.jpg" alt="" fill priority className="object-cover blur-[6px] opacity-40" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-forest-900/80 via-forest-900/70 to-forest-900" />

      {/* Large faint emblem, echoing the brand texture */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ opacity: 0.06, scale: 1 }}
        transition={{ duration: 2.5, delay: 1.6 }}
      >
        <Image src="/img/logo-emblem.png" alt="" width={720} height={905} className="w-[90vw] max-w-[720px] h-auto" />
      </motion.div>

      <div className="relative z-10 flex flex-col items-center text-center px-6 pt-24 pb-28">
        <motion.p
          className="eyebrow mb-10"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 2 }}
        >
          {SITE.address} · {SITE.country}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 2.1, ease: [0.76, 0, 0.24, 1] }}
        >
          <h1 className="sr-only">Te Pishat Restaurant</h1>
          <Image
            src="/img/logo-full.png"
            alt="Te Pishat Restaurant"
            width={834}
            height={548}
            priority
            className="w-[78vw] max-w-[560px] h-auto"
          />
        </motion.div>

        <motion.div
          className="gold-line w-32 my-8"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 2.6 }}
        />

        <motion.p
          className="font-serif text-xl md:text-3xl font-light italic text-[#F3EEE3]/80 max-w-2xl"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.8 }}
        >
          Restorant familjar nën hijen e pishave.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-12 w-full max-w-xs sm:max-w-none sm:w-auto"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 3 }}
        >
          <button
            onClick={() => scrollTo('#booking')}
            className="group relative px-10 py-4 bg-gold text-forest-900 text-[11px] tracking-[0.3em] uppercase font-semibold overflow-hidden"
          >
            <span className="relative z-10">Rezervo tavolinë</span>
            <div className="absolute inset-0 bg-gold-light translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </button>
          <button
            onClick={() => scrollTo('#menu')}
            className="px-10 py-4 border border-gold/50 text-gold text-[11px] tracking-[0.3em] uppercase hover:border-gold hover:bg-gold/10 transition-all duration-300"
          >
            Shiko menynë
          </button>
        </motion.div>
      </div>

      <motion.button
        onClick={() => scrollTo('#about')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-gold/60 hover:text-gold transition-colors"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.4 }}
        aria-label="Lëviz poshtë"
      >
        <span className="text-[10px] tracking-[0.4em] uppercase">Zbulo</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <HiArrowDown size={14} />
        </motion.div>
      </motion.button>
    </section>
  )
}
