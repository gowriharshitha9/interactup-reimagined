import React, { useState } from 'react';
import { Sparkles, RotateCcw } from 'lucide-react';

const BUBBLE_STATS = [
  {
    id: 'members',
    title: '6,000+',
    subtitle: 'Community Members Pan-India',
    size: 'w-44 h-44 sm:w-52 sm:h-52',
    delay: '0s',
    accent: 'from-purple-500/25 via-fuchsia-500/15 to-indigo-500/20',
  },
  {
    id: 'chapters',
    title: '45+',
    subtitle: 'Campus Chapters & Reach',
    size: 'w-40 h-40 sm:w-48 sm:h-48',
    delay: '0.4s',
    accent: 'from-violet-500/25 via-purple-500/15 to-pink-500/20',
  },
  {
    id: 'projects',
    title: 'Live Projects',
    subtitle: 'Field Audits, Research & Campus Drives',
    size: 'w-44 h-44 sm:w-52 sm:h-52',
    delay: '0.8s',
    accent: 'from-indigo-500/25 via-purple-500/15 to-sky-500/20',
  },
  {
    id: 'national',
    title: 'National',
    subtitle: 'Competitions & Case Leagues',
    size: 'w-40 h-40 sm:w-48 sm:h-48',
    delay: '1.2s',
    accent: 'from-fuchsia-500/25 via-purple-500/15 to-violet-500/20',
  },
  {
    id: 'internships',
    title: 'Internships',
    subtitle: '& Freelancing Pathways',
    size: 'w-44 h-44 sm:w-52 sm:h-52',
    delay: '0.3s',
    accent: 'from-purple-600/25 via-indigo-500/15 to-purple-400/20',
  },
  {
    id: 'global',
    title: 'Global Meets',
    subtitle: 'International Monthly Meets',
    size: 'w-40 h-40 sm:w-48 sm:h-48',
    delay: '0.7s',
    accent: 'from-violet-600/25 via-fuchsia-500/15 to-purple-500/20',
  },
  {
    id: 'startup',
    title: 'Startup Lab',
    subtitle: 'Pitching & Idea Testing Ground',
    size: 'w-44 h-44 sm:w-52 sm:h-52',
    delay: '1.1s',
    accent: 'from-amber-400/20 via-purple-500/20 to-fuchsia-500/20',
  },
  {
    id: 'ai-career',
    title: 'AI & Career',
    subtitle: 'AI Updates & Career Readiness',
    size: 'w-40 h-40 sm:w-48 sm:h-48',
    delay: '1.5s',
    accent: 'from-sky-400/20 via-purple-500/20 to-indigo-500/20',
  },
];

export default function EcosystemBubbles({ daylight }) {
  // Tracks which bubbles are currently popped: { [id]: true }
  const [poppedMap, setPoppedMap] = useState({});
  // Tracks bubbles that just reformed so we play the spring bounce entrance
  const [reformedMap, setReformedMap] = useState({});

  const triggerPop = (id) => {
    if (poppedMap[id]) return;

    setPoppedMap((prev) => ({ ...prev, [id]: true }));

    // Reform the bubble back after 1.7 seconds
    setTimeout(() => {
      setPoppedMap((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
      setReformedMap((prev) => ({ ...prev, [id]: true }));

      setTimeout(() => {
        setReformedMap((prev) => {
          const next = { ...prev };
          delete next[id];
          return next;
        });
      }, 600);
    }, 1700);
  };

  const popAll = () => {
    BUBBLE_STATS.forEach((b, i) => {
      setTimeout(() => triggerPop(b.id), i * 90);
    });
  };

  return (
    <section
      id="ecosystem-bubbles"
      className={`relative w-full overflow-hidden py-20 sm:py-28 px-5 sm:px-10 border-t transition-colors duration-500 ${
        daylight
          ? 'border-purple-200/70 bg-[#faf8ff] text-zinc-950'
          : 'border-purple-500/20 bg-[#06050a] text-white'
      }`}
    >
      {/* Ambient Background Glow */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[420px] rounded-full blur-3xl"
        style={{
          background: daylight
            ? 'radial-gradient(circle, rgba(147,51,234,0.12) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(147,51,234,0.22) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
          <div>
            <span
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 font-mono-tech text-[11px] font-bold tracking-[0.18em] uppercase ${
                daylight
                  ? 'border-purple-300 bg-purple-100/70 text-purple-900'
                  : 'border-purple-500/35 bg-purple-950/50 text-purple-300'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5 text-purple-500" />
              <span>INTERACTIVE ECOSYSTEM PILLARS</span>
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl uppercase tracking-tight">
              TOUCH A BUBBLE.{' '}
              <span className="text-purple-500">POP THE SCALE.</span>
            </h2>
            
          </div>

          <button
            onClick={popAll}
            className={`self-start sm:self-auto inline-flex items-center gap-2 rounded-full border px-5 py-2.5 font-mono-tech text-xs font-bold uppercase transition-all cursor-pointer ${
              daylight
                ? 'border-purple-300 bg-white text-zinc-900 hover:bg-purple-600 hover:text-white hover:border-purple-600'
                : 'border-purple-500/35 bg-[#120d21] text-purple-200 hover:bg-purple-600 hover:text-white'
            }`}
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Pop All Bubbles</span>
          </button>
        </div>

        {/* === INTERACTIVE BUBBLE CLUSTER === */}
        <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-8 py-4">
          {BUBBLE_STATS.map((item) => {
            const isPopped = !!poppedMap[item.id];
            const justReformed = !!reformedMap[item.id];

            return (
              <div
                key={item.id}
                style={{ animationDelay: item.delay }}
                className={`relative flex items-center justify-center ${item.size} ${
                  !isPopped ? 'animate-bubble-float' : ''
                }`}
              >
                {isPopped ? (
                  /* === POPPED STATE: BURST RING + NAME TAG === */
                  <div className="relative flex h-full w-full items-center justify-center">
                    {/* Expanding Pop Shockwave Ring */}
                    <span className="pointer-events-none absolute inset-2 rounded-full border-2 border-purple-500 animate-bubble-ring" />

                    {/* Tiny Spark Dots */}
                    <span className="pointer-events-none absolute -top-1 left-1/2 h-2 w-2 rounded-full bg-purple-400 animate-ping" />
                    <span className="pointer-events-none absolute bottom-2 right-4 h-2 w-2 rounded-full bg-fuchsia-400 animate-ping" />
                    <span className="pointer-events-none absolute top-5 left-3 h-1.5 w-1.5 rounded-full bg-purple-500 animate-ping" />

                    {/* Floating Name Label While Reforming */}
                    <span className="font-mono-tech text-xs sm:text-sm font-extrabold tracking-widest text-purple-500 uppercase animate-pulse text-center px-2">
                      {item.title}
                    </span>
                  </div>
                ) : (
                  /* === INTACT GLASS BUBBLE === */
                  <button
                    type="button"
                    onClick={() => triggerPop(item.id)}
                    aria-label={`Pop ${item.title} bubble`}
                    className={`group relative flex h-full w-full flex-col items-center justify-center rounded-full border p-5 text-center select-none cursor-pointer transition-transform duration-300 hover:scale-108 active:scale-90 bg-gradient-to-br ${
                      item.accent
                    } backdrop-blur-md ${
                      justReformed ? 'animate-bubble-reform' : ''
                    } ${
                      daylight
                        ? 'border-purple-300/90 bg-white/80 text-zinc-950 shadow-[inset_0_2px_14px_rgba(255,255,255,0.9),0_12px_28px_rgba(126,34,206,0.14)] hover:border-purple-600'
                        : 'border-purple-400/35 bg-[#120d22]/80 text-white shadow-[inset_0_2px_16px_rgba(192,132,252,0.22),0_12px_32px_rgba(0,0,0,0.55)] hover:border-purple-400'
                    }`}
                  >
                    {/* Specular Bubble Gloss Reflection */}
                    <span className="pointer-events-none absolute top-4 left-7 h-5 w-10 -rotate-25 rounded-full bg-white/40 blur-[1px]" />

                    <span className="font-display text-xl sm:text-2xl uppercase leading-none text-purple-600 dark:text-purple-400 group-hover:scale-105 transition-transform">
                      {item.title}
                    </span>

                    <span
                      className={`mt-2 text-[11px] sm:text-xs font-semibold leading-snug max-w-[85%] ${
                        daylight ? 'text-zinc-700' : 'text-zinc-300'
                      }`}
                    >
                      {item.subtitle}
                    </span>
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}