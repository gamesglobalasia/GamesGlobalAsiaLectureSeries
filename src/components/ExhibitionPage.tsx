import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Calendar, Clock, MapPin } from 'lucide-react';
import { exhibition } from '../data/exhibition';

/** A dark panel standing in for the poster's flat type boxes. */
const BOX = 'relative bg-cosmic-panel/95 border border-cosmic-yellow/30 p-6 md:p-8';
const EYEBROW = 'text-[10px] uppercase tracking-[0.3em] text-cosmic-sage font-semibold';

function MetaRow({ icon: Icon, label, lines }: { icon: typeof Clock; label: string; lines: string[] }) {
  return (
    <div className="flex gap-3">
      <Icon className="w-4 h-4 text-cosmic-yellow mt-1 shrink-0" />
      <div>
        <p className="text-[10px] uppercase tracking-[0.2em] text-cosmic-sage font-semibold">{label}</p>
        {lines.map((line) => (
          <p key={line} className="text-sm text-cosmic-cream font-light mt-0.5">{line}</p>
        ))}
      </div>
    </div>
  );
}

/** A poster, linked to the full-size image. */
function Poster({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  return (
    <a
      href={src}
      target="_blank"
      rel="noopener noreferrer"
      className={`block border border-cosmic-yellow/30 overflow-hidden hover:border-cosmic-yellow transition ${className}`}
    >
      <img src={src} alt={alt} className="w-full h-auto" loading="lazy" />
    </a>
  );
}

function goHome() {
  window.location.hash = '';
}

export default function ExhibitionPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = `${exhibition.title} — Games and Global Asian Lecture Series`;
    return () => {
      document.title = 'Games and Global Asian Lecture Series';
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-cosmic-night text-cosmic-cream selection:bg-cosmic-yellow selection:text-cosmic-ink">

      {/* Side decoration: the poster's halftone texture. Fixed, so the margins
          stay dressed while the column scrolls. */}
      <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
        <div className="cosmic-halftone absolute inset-0" />
      </div>

      {/* Navigation */}
      <header className="sticky top-0 z-40 bg-cosmic-night/90 backdrop-blur border-b border-cosmic-yellow/15">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
          <button
            onClick={goHome}
            className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-widest text-cosmic-sage hover:text-cosmic-yellow transition"
            id="back-to-home"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to lecture series</span>
          </button>

          <span className="hidden sm:block font-serif font-semibold text-sm text-cosmic-cream tracking-tight">
            Games &amp; Global Asia
          </span>
        </div>
      </header>

      <motion.main
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative z-10 max-w-5xl mx-auto px-6 py-16 md:py-20 space-y-8"
      >

        {/* Title block */}
        <div className={BOX}>
          <h1 className="font-serif text-5xl md:text-7xl leading-[1.05] text-cosmic-yellow">
            {exhibition.title}
          </h1>
          <p className="font-serif italic text-xl md:text-2xl text-cosmic-cream mt-4 leading-snug">
            {exhibition.subtitle}
          </p>
        </div>

        {/* When and where */}
        <div className={`${BOX} grid grid-cols-1 sm:grid-cols-3 gap-6`}>
          <MetaRow icon={Calendar} label="Date" lines={[exhibition.date]} />
          <MetaRow icon={Clock} label="Time" lines={[exhibition.time]} />
          <MetaRow icon={MapPin} label="Location" lines={exhibition.location} />
        </div>

        {/* Posters */}
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {exhibition.posters.map((src, i) => (
            <div key={src}>
              <Poster src={src} alt={`${exhibition.title} poster, version ${i + 1}`} />
            </div>
          ))}
        </section>

        {/* Description */}
        <section className={BOX}>
          <div className="max-w-3xl mx-auto space-y-6">
            <h2 className={EYEBROW}>Description</h2>
            {exhibition.description.map((paragraph, i) => (
              <p key={i} className="text-sm md:text-base font-light leading-relaxed text-cosmic-cream/90">
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        {/* Works */}
        <ol className="space-y-8">
          {exhibition.works.map((work, i) => (
            <motion.li
              key={work.id}
              id={work.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: Math.min(i, 4) * 0.06 }}
              className={`${BOX} ${
                work.poster ? 'grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-6 md:gap-10' : ''
              }`}
            >
              {work.poster && (
                <Poster src={work.poster} alt={`${work.title} poster`} className="w-full max-w-[200px]" />
              )}
              <div className={work.poster ? '' : 'max-w-3xl mx-auto'}>
                <p className="text-[10px] uppercase tracking-[0.2em] text-cosmic-sage font-semibold">
                  {work.medium}
                </p>
                <h3 className="font-serif font-semibold text-2xl md:text-3xl text-cosmic-yellow mt-2">
                  {work.title}
                </h3>
                <p className="font-serif italic text-lg text-cosmic-cream mt-1">{work.artist}</p>
                <p className="text-sm md:text-base font-light leading-relaxed text-cosmic-cream/90 mt-5">
                  {work.description}
                </p>
              </div>
            </motion.li>
          ))}
        </ol>

        {/* Curators and support */}
        <section className={`${BOX} grid grid-cols-1 md:grid-cols-2 gap-10`}>
          <div>
            <h3 className={`${EYEBROW} mb-4`}>Curators</h3>
            <p className="font-serif font-semibold text-xl text-cosmic-yellow">{exhibition.curators}</p>
          </div>
          <div>
            <h3 className={`${EYEBROW} mb-4`}>Support</h3>
            <p className="text-sm leading-relaxed text-cosmic-cream/90 font-light">{exhibition.support}</p>
          </div>
        </section>

        <div className="pt-4">
          <button
            onClick={goHome}
            className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-widest text-cosmic-sage hover:text-cosmic-yellow transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to lecture series</span>
          </button>
        </div>

      </motion.main>
    </div>
  );
}
