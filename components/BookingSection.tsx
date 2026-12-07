'use client'

import { useState, useCallback, useEffect } from 'react'
import { FiPhone, FiMail, FiCalendar } from 'react-icons/fi'
import Image from 'next/image'
import Overlay from './Overlay'
import Reveal, { SectionTitle } from './Reveal'
import { SITE } from './site'

const types = [
  { val: 'Tavolinë', sub: 'Drekë ose darkë' },
  { val: 'Festë familjare', sub: 'Ditëlindje, fejesë…' },
  { val: 'Event / Grup', sub: 'Grupe të mëdha' },
]
const times = ['12:00', '13:00', '14:00', '15:00', '17:00', '18:00', '19:00', '20:00', '21:00']
const guestOpts = ['1', '2', '3', '4', '5', '6', '8', '10+']

const label = 'block text-[10px] tracking-[0.3em] text-gold/80 uppercase mb-3 font-medium'
const input =
  'w-full bg-transparent border-b border-[#F3EEE3]/15 focus:border-gold pb-3 pt-1 text-[#F3EEE3] placeholder-[#F3EEE3]/25 outline-none text-sm transition-colors'
const chip = (on: boolean) =>
  `border text-xs transition-all duration-300 ${
    on ? 'bg-gold text-forest-900 border-gold font-semibold' : 'border-[#F3EEE3]/15 text-[#F3EEE3]/55 hover:border-gold/50 hover:text-gold'
  }`

export default function BookingSection() {
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])

  useEffect(() => {
    const onOpen = () => setOpen(true)
    window.addEventListener('open-booking', onOpen)
    return () => window.removeEventListener('open-booking', onOpen)
  }, [])
  const [f, setF] = useState({ type: types[0].val, name: '', phone: '', date: '', time: '19:00', guests: '4', note: '' })
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setF(prev => ({ ...prev, [k]: e.target.value }))

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const body = [
      `Përshëndetje, dëshiroj të bëj një rezervim:`,
      ``,
      `Lloji: ${f.type}`,
      `Emri: ${f.name}`,
      `Telefoni: ${f.phone}`,
      `Data: ${f.date}`,
      `Ora: ${f.time}`,
      `Numri i personave: ${f.guests}`,
      f.note ? `Shënim: ${f.note}` : '',
    ].join('\n')
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(`Rezervim — ${f.name}, ${f.date}`)}&body=${encodeURIComponent(body)}`
  }

  return (
    <section id="booking" className="relative py-28 md:py-36 bg-forest-900 overflow-hidden">
      <div className="max-w-2xl mx-auto px-5 md:px-8">
        <SectionTitle eyebrow="Ju presim" title="Bëni një" accent="rezervim" />

        <Reveal delay={0.1} className="text-center">
          <p className="text-[#F3EEE3]/55 leading-relaxed mb-10 max-w-xl mx-auto">
            Rezervoni tavolinën tuaj, një festë familjare apo një event — ne kujdesemi për gjithçka tjetër.
          </p>
          <button
            onClick={() => setOpen(true)}
            className="group relative inline-flex items-center gap-4 px-14 py-5 bg-gold text-forest-900 text-[12px] tracking-[0.35em] uppercase font-semibold overflow-hidden"
          >
            <FiCalendar size={16} className="relative z-10" />
            <span className="relative z-10">Rezervo tani</span>
            <div className="absolute inset-0 bg-gold-light translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </button>
        </Reveal>

        <Overlay open={open} onClose={close} label="Formulari i rezervimit">
          <div className="text-center mb-12">
            <Image src="/img/logo-emblem.png" alt="" width={56} height={70} className="mx-auto mb-6" />
            <h2 className="font-serif text-5xl md:text-6xl font-light">
              Bëni një <span className="text-gold-gradient italic">rezervim</span>
            </h2>
            <div className="gold-line w-24 mx-auto mt-6" />
          </div>
          <form onSubmit={submit} className="panel p-6 md:p-10 text-left">
            <p className="text-center text-[#F3EEE3]/45 text-sm mb-8">Plotësoni të dhënat — do të hapet emaili juaj me rezervimin gati për dërgim.</p>

            <div className="grid grid-cols-3 gap-2 md:gap-3 mb-10">
              {types.map(t => (
                <button type="button" key={t.val} onClick={() => setF(p => ({ ...p, type: t.val }))} className={`${chip(f.type === t.val)} py-4 px-2`}>
                  <span className="block text-[10px] md:text-[11px] tracking-[0.12em] uppercase">{t.val}</span>
                  <span className="hidden md:block text-[10px] opacity-70 mt-1">{t.sub}</span>
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8 mb-9">
              <div><label className={label}>Emri dhe mbiemri</label><input required className={input} placeholder="Emri juaj" value={f.name} onChange={set('name')} /></div>
              <div><label className={label}>Telefoni</label><input required type="tel" className={input} placeholder="04x xxx xxx" value={f.phone} onChange={set('phone')} /></div>
              <div><label className={label}>Data</label><input required type="date" className={`${input} [color-scheme:dark]`} value={f.date} onChange={set('date')} /></div>
            </div>

            <div className="mb-9">
              <label className={label}>Numri i personave</label>
              <div className="flex flex-wrap gap-2">
                {guestOpts.map(n => (
                  <button type="button" key={n} onClick={() => setF(p => ({ ...p, guests: n }))} className={`${chip(f.guests === n)} w-11 h-11`}>{n}</button>
                ))}
              </div>
            </div>

            <div className="mb-9">
              <label className={label}>Ora</label>
              <div className="flex flex-wrap gap-2">
                {times.map(t => (
                  <button type="button" key={t} onClick={() => setF(p => ({ ...p, time: t }))} className={`${chip(f.time === t)} px-4 py-2`}>{t}</button>
                ))}
              </div>
            </div>

            <div className="mb-10">
              <label className={label}>Shënime</label>
              <textarea rows={3} className={`${input} resize-none`} placeholder="Rast i veçantë, ulëse për fëmijë, alergji…" value={f.note} onChange={set('note')} />
            </div>

            <button type="submit" className="group relative w-full py-5 bg-gold text-forest-900 text-[11px] tracking-[0.4em] uppercase font-semibold overflow-hidden">
              <span className="relative z-10">Dërgo rezervimin</span>
              <div className="absolute inset-0 bg-gold-light translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </button>
          </form>
          <p className="text-center text-[#F3EEE3]/40 text-sm mt-10 mb-4">Ose na kontaktoni direkt</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href={SITE.phoneHref} className="flex items-center justify-center gap-3 px-8 py-4 bg-gold text-forest-900 text-[11px] tracking-[0.25em] uppercase font-semibold hover:bg-gold-light transition-colors">
              <FiPhone size={15} /> Thirr {SITE.phoneDisplay}
            </a>
            <a href={`mailto:${SITE.email}`} className="flex items-center justify-center gap-3 px-8 py-4 border border-gold/50 text-gold text-[11px] tracking-[0.25em] uppercase hover:border-gold transition-colors">
              <FiMail size={15} /> Na shkruani
            </a>
          </div>
        </Overlay>
      </div>
    </section>
  )
}
