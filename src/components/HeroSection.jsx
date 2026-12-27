import React, { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';

const HERO_SLIDES = [
  {
    image: '/hero/slide-1.png',
    quote: 'STEP INTO THE CIRCLE — EVERY VOICE STARTS WITH ONE SENTENCE.',
    sub: 'Unscripted Campus Speaking Circles • 6,000+ Members',
  },
  {
    image: '/hero/slide-2.png',
    quote: 'LOOKING FOR ORGANIC NETWORKING? BUILD ZERO-EGO ALLIANCES.',
    sub: 'Peer Debates, Referrals & Cross-Discipline Teams',
  },
  {
    image: '/hero/slide-3.png',
    quote: 'FIND YOUR TRIBE — GROW WITH CURATED STUDENT BUILDER CIRCLES.',
    sub: '45+ Active Campus Chapters Across India',
  },
  {
    image: '/hero/slide-4.png',
    quote: 'READY TO ELIMINATE STAGE FEAR? OWN THE MIC LIVE.',
    sub: 'Weekly Impromptu Showcases & National Summits',
  },
];

const SOCIAL_LINKS = [
  {
    name: 'WhatsApp',
    href: 'https://chat.whatsapp.com/LVXuFXetdjK0S8jAUXOZgh',
    delay: '0.95s',
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824z" />
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com',
    delay: '1.05s',
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com',
    delay: '1.15s',
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
      </svg>
    ),
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com',
    delay: '1.25s',
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
];

export default function HeroSection({ daylight, onToggleTheme }) {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4200);

    return () => clearInterval(interval);
  }, []);

  const current = HERO_SLIDES[activeSlide];

  return (
    <section
      id="home-lounge"
      className={`relative min-h-screen w-full overflow-hidden flex flex-col justify-between pt-24 pb-8 px-6 sm:px-12 transition-colors duration-500 ${
        daylight ? 'bg-[#faf8ff] text-zinc-950' : 'bg-[#050408] text-white'
      }`}
    >
      {/* === 1. PURPLE CURTAIN WIPE REVEAL === */}
      <div className="pointer-events-none fixed inset-0 z-30 bg-gradient-to-r from-[#4c1d95] via-[#9333ea] to-[#581c87] animate-curtain-wipe" />

      {/* === 2. CYCLING FULL-BLEED GROUP PHOTOS (POPS ON HERO) === */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <img
          key={current.image}
          src={current.image}
          alt="InteractUp student speaking community"
          className={`h-full w-full object-cover object-center animate-photo-pop ${
            daylight ? 'opacity-25' : 'opacity-55'
          }`}
        />

        {/* Black & Purple Contrast Veil so Text Stays Razor-Sharp */}
        {daylight ? (
          <div className="absolute inset-0 bg-gradient-to-r from-[#faf8ff]/95 via-[#faf8ff]/80 to-[#faf8ff]/45" />
        ) : (
          <>
            <div className="absolute inset-0 bg-gradient-to-r from-[#050408]/95 via-[#090514]/80 to-[#140826]/45" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050408] via-transparent to-[#050408]/75" />
          </>
        )}
      </div>

      {/* === 3. TOP BAR IN HERO (ENABLES AFTER REVEAL): LIGHT MODE TOGGLE === */}
      <div className="relative z-20 mx-auto flex w-full max-w-7xl items-center justify-center pt-1 animate-post-reveal">
        <button
          onClick={onToggleTheme}
          aria-label="Toggle Light Mode"
          className={`flex items-center gap-2 rounded-full border px-4 py-1.5 font-mono-tech text-[11px] font-bold tracking-[0.14em] uppercase backdrop-blur-md transition-all cursor-pointer ${
            daylight
              ? 'border-purple-300 bg-white/90 text-zinc-950 shadow-sm hover:border-purple-600'
              : 'border-purple-500/40 bg-[#120b24]/85 text-purple-200 shadow-[0_0_24px_rgba(147,51,234,0.3)] hover:border-purple-400 hover:text-white'
          }`}
        >
          {daylight ? (
            <>
              <Moon className="h-3.5 w-3.5 text-purple-600" />
              <span>Dark Purple Mode</span>
            </>
          ) : (
            <>
              <Sun className="h-3.5 w-3.5 text-purple-400" />
              <span>Light Mode</span>
            </>
          )}
        </button>
      </div>

      {/* === 4. CENTER HERO CONTENT: ONLY THE SLIDING QUOTE + POPPING PHOTO MESSAGE === */}
      <div className="relative z-10 mx-auto my-auto grid w-full max-w-7xl grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end py-8">
        {/* LEFT 7 COLUMNS: ONLY THE SLIDING QUOTE */}
        <div className="lg:col-span-7">
          <h1 className="font-display uppercase leading-[0.98] text-4xl sm:text-6xl xl:text-[4.6rem] tracking-tight">
            <span
              style={{ animationDelay: '0.45s' }}
              className="block animate-slide-text"
            >
              YOU DON&apos;T HAVE TO
            </span>
            <span
              style={{ animationDelay: '0.58s' }}
              className="block animate-slide-text mt-1"
            >
              BE{' '}
              <span className="inline-block rounded-md bg-purple-600 px-3 py-0.5 text-white shadow-[0_0_28px_rgba(147,51,234,0.55)]">
                GREAT
              </span>{' '}
              TO START,
            </span>
            <span
              style={{ animationDelay: '0.71s' }}
              className="block animate-slide-text mt-1"
            >
              BUT YOU HAVE TO
            </span>
            <span
              style={{ animationDelay: '0.84s' }}
              className="block animate-slide-text mt-1"
            >
              START TO BE GREAT.
            </span>
          </h1>
        </div>

        {/* RIGHT 5 COLUMNS: POPPING QUOTE MESSAGE TIED TO THE ACTIVE PHOTO */}
        <div className="lg:col-span-5 flex flex-col items-start lg:items-end">
          <div
            key={activeSlide}
            className={`animate-quote-pop w-full max-w-md rounded-2xl border p-5 sm:p-6 backdrop-blur-md ${
              daylight
                ? 'border-purple-300/80 bg-white/90 text-zinc-950 shadow-xl'
                : 'border-purple-500/35 bg-[#0c0817]/85 text-white shadow-[0_12px_40px_rgba(0,0,0,0.65)]'
            }`}
          >
            <div className="flex items-center justify-between font-mono-tech text-[10px] tracking-[0.18em] uppercase text-purple-400">
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-purple-500 animate-pulse" />
                MOMENT 0{activeSlide + 1} / 0{HERO_SLIDES.length}
              </span>
              <span className="opacity-75">LIVE COMMUNITY</span>
            </div>

            <p className="mt-3 font-display text-lg sm:text-xl uppercase leading-snug">
              &ldquo;{current.quote}&rdquo;
            </p>

            <p
              className={`mt-2 font-mono-tech text-[11px] ${
                daylight ? 'text-zinc-600' : 'text-purple-200/80'
              }`}
            >
              {current.sub}
            </p>

            {/* Slide Progress Indicators */}
            <div className="mt-4 flex items-center gap-2">
              {HERO_SLIDES.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveSlide(idx)}
                  aria-label={`Show photo ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === activeSlide
                      ? 'w-8 bg-purple-500'
                      : 'w-2 bg-current/25 hover:bg-purple-400'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* === 5. BOTTOM BAR: STAGGERED POP SOCIAL ICONS === */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between border-t border-current/10 pt-5">
        <div className="flex items-center gap-2.5">
          {SOCIAL_LINKS.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              aria-label={social.name}
              title={social.name}
              style={{ animationDelay: social.delay }}
              className={`animate-social-pop flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-200 hover:-translate-y-1 hover:bg-purple-600 hover:text-white hover:border-purple-500 ${
                daylight
                  ? 'border-purple-200 bg-white text-zinc-900'
                  : 'border-purple-500/30 bg-[#120b24] text-zinc-200'
              }`}
            >
              {social.svg}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}