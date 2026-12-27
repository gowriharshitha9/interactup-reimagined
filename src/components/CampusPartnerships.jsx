import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ChevronUp,
  ChevronDown,
  X,
} from 'lucide-react';

const CHAPTER_BENEFITS = [
  {
    id: 1,
    tag: 'Skill & Leadership',
    title: 'Campus Competitions',
    desc: 'Structured campus competitions built to cultivate soft skills, leadership, and future-leader readiness for students across every academic discipline.',
  },
  {
    id: 2,
    tag: 'Campus R&D',
    title: 'R&D Integration',
    desc: 'InteractUp continuously researches new skill workflows; campus management can collaborate in R&D and deploy proven student-support techniques on campus.',
  },
  {
    id: 3,
    tag: 'Campus Impact',
    title: 'Campus Live Projects',
    desc: 'Industry live projects brought directly to campus, tailored to campus requirements for measurable student impact and elevated campus visibility.',
  },
  {
    id: 4,
    tag: 'Career Pathways',
    title: 'Campus Internships',
    desc: 'Curated internship pathways aligned to campus schedules and student specializations across Engineering, Medical, Law, Management, Commerce, and Arts.',
  },
  {
    id: 5,
    tag: 'Global Delegation',
    title: 'Global Delegation',
    desc: 'InteractUp International hosts monthly meets with global delegates; selected campus students receive exclusive international delegation opportunities.',
  },
  {
    id: 6,
    tag: 'Flagship Immersions',
    title: 'Campus Immersions',
    desc: 'Structured immersion programs, including flagship cohorts like the New Delhi Edition, hosted for partner campuses and student delegates.',
  },
  {
    id: 7,
    tag: 'Disclosed to Partner Colleges',
    title: 'Evolving Benefits',
    desc: 'Many other benefits that come up from time to time, given to and disclosed directly to official partner colleges as new national initiatives, summits, and opportunities roll out.',
  },
];

export default function CampusPartnerships({ daylight }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [collabModalOpen, setCollabModalOpen] = useState(false);

  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Continuous smooth vertical step through all 7 benefits (pauses on hover)
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % CHAPTER_BENEFITS.length);
    }, 2400);
    return () => clearInterval(timer);
  }, [isPaused]);

  const total = CHAPTER_BENEFITS.length;

  const getRelativeOffset = (idx) => {
    let diff = idx - activeIndex;
    if (diff > Math.floor(total / 2)) diff -= total;
    if (diff < -Math.floor(total / 2)) diff += total;
    return diff;
  };

  const activeBenefit = CHAPTER_BENEFITS[activeIndex];

  return (
    <>
      <section
        ref={sectionRef}
        id="campus-partnerships"
        className={`relative w-full overflow-hidden py-24 sm:py-32 px-5 sm:px-10 border-t transition-colors duration-500 ${
          daylight
            ? 'border-zinc-200 bg-[#faf8ff] text-zinc-950'
            : 'border-zinc-800/80 bg-[#06050a] text-white'
        }`}
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            {/* ===============================================================
                LEFT 5 COLUMNS: HEADING, COPY & TWO BUTTONS BELOW THE TEXT
               =============================================================== */}
            <div
              className={`lg:col-span-5 transition-all duration-700 ease-out ${
                inView
                  ? 'translate-x-0 opacity-100'
                  : '-translate-x-10 opacity-0'
              }`}
            >
              <p className="font-mono-tech text-[11px] font-bold tracking-[0.2em] text-purple-600 dark:text-purple-400 uppercase">
                COLLEGE &amp; UNIVERSITY PARTNERSHIPS
              </p>

              <h2 className="mt-3 font-display text-3xl sm:text-5xl uppercase leading-[1.03] tracking-tight">
                LAUNCH AN OFFICIAL INTERACTUP{' '}
                <span className="underline decoration-purple-600 decoration-4 underline-offset-8">
                  COLLEGE CHAPTER
                </span>{' '}
                ON YOUR CAMPUS
              </h2>

              <p
                className={`mt-5 text-sm sm:text-[15px] leading-relaxed ${
                  daylight ? 'text-zinc-600' : 'text-zinc-300'
                }`}
              >
                Partner with our National Committees to bring verified campus
                visibility, student-support R&amp;D, live industry projects,
                curated internships, and international delegation pathways
                directly to students across every academic stream on your
                campus.
              </p>

              {/* TWO BUTTONS RIGHT BELOW THE TEXT */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setCollabModalOpen(true)}
                  className={`rounded-none px-6 py-4 font-mono-tech text-xs font-extrabold tracking-wider uppercase transition-all duration-200 hover:-translate-y-0.5 cursor-pointer ${
                    daylight
                      ? 'bg-zinc-950 text-white hover:bg-purple-600'
                      : 'bg-white text-zinc-950 hover:bg-purple-500 hover:text-white'
                  }`}
                >
                  OPEN A COLLEGE COLLAB
                </button>

                <button
                  type="button"
                  onClick={() => setCollabModalOpen(true)}
                  className={`rounded-none border px-6 py-4 font-mono-tech text-xs font-extrabold tracking-wider uppercase transition-all duration-200 hover:-translate-y-0.5 cursor-pointer ${
                    daylight
                      ? 'border-zinc-300 bg-transparent text-zinc-950 hover:border-purple-600'
                      : 'border-zinc-700 bg-transparent text-white hover:border-purple-400'
                  }`}
                >
                  BRAND &amp; AUDIT PARTNERSHIPS
                </button>
              </div>
            </div>

            {/* ===============================================================
                RIGHT 7 COLUMNS: FLOATING UNBOXED BLUR-TEXT SCROLLER
               =============================================================== */}
            <div
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              style={{ transitionDelay: '160ms' }}
              className={`lg:col-span-7 lg:pl-8 transition-all duration-700 ease-out ${
                inView
                  ? 'translate-x-0 opacity-100'
                  : 'translate-x-10 opacity-0'
              }`}
            >
              {/* Minimal Top Label & Step Controls (No Box) */}
              <div className="flex items-center justify-between pb-2">
                <span className="font-mono-tech text-[11px] font-bold tracking-[0.2em] text-purple-600 dark:text-purple-400 uppercase">
                  BENEFITS THAT YOU CANNOT IGNORE
                </span>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) =>
                        prev === 0 ? total - 1 : prev - 1
                      )
                    }
                    aria-label="Previous benefit"
                    className={`flex h-8 w-8 items-center justify-center rounded-none border transition-colors cursor-pointer ${
                      daylight
                        ? 'border-zinc-300 text-zinc-800 hover:border-purple-600 hover:text-purple-600'
                        : 'border-zinc-700 text-zinc-200 hover:border-purple-400 hover:text-purple-400'
                    }`}
                  >
                    <ChevronUp className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) => (prev + 1) % total)
                    }
                    aria-label="Next benefit"
                    className={`flex h-8 w-8 items-center justify-center rounded-none border transition-colors cursor-pointer ${
                      daylight
                        ? 'border-zinc-300 text-zinc-800 hover:border-purple-600 hover:text-purple-600'
                        : 'border-zinc-700 text-zinc-200 hover:border-purple-400 hover:text-purple-400'
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Open Floating Vertical Blur-Text Drum */}
              <div className="relative h-[280px] sm:h-[310px] w-full overflow-hidden select-none">
                {CHAPTER_BENEFITS.map((item, idx) => {
                  const offset = getRelativeOffset(idx); // -3 .. +3
                  const absOffset = Math.abs(offset);
                  const isCurrent = offset === 0;

                  const blurPx =
                    absOffset === 0
                      ? 0
                      : absOffset === 1
                      ? 1.5
                      : absOffset === 2
                      ? 3.4
                      : 6;
                  const opacityVal =
                    absOffset === 0
                      ? 1
                      : absOffset === 1
                      ? 0.55
                      : absOffset === 2
                      ? 0.26
                      : 0.08;
                  const scaleVal =
                    absOffset === 0
                      ? 1
                      : absOffset === 1
                      ? 0.93
                      : absOffset === 2
                      ? 0.87
                      : 0.82;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      style={{
                        transform: `translateY(calc(-50% + ${
                          offset * 50
                        }px)) scale(${scaleVal})`,
                        filter: `blur(${blurPx}px)`,
                        opacity: opacityVal,
                      }}
                      className="absolute top-1/2 left-0 right-0 flex items-center gap-3.5 text-left transition-all duration-500 ease-out cursor-pointer"
                    >
                      <span
                        className={`font-display text-2xl sm:text-4xl transition-all duration-300 ${
                          isCurrent
                            ? 'translate-x-0 opacity-100 text-purple-600 dark:text-purple-400'
                            : '-translate-x-3 opacity-0 w-0 overflow-hidden'
                        }`}
                      >
                        →
                      </span>

                      <span
                        className={`font-display text-2xl sm:text-4xl uppercase tracking-tight transition-colors ${
                          isCurrent
                            ? daylight
                              ? 'text-zinc-950'
                              : 'text-white'
                            : daylight
                            ? 'text-zinc-500 hover:text-zinc-900'
                            : 'text-zinc-400 hover:text-white'
                        }`}
                      >
                        {item.title}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Unboxed Active Benefit Readout */}
              <div
                className={`border-t pt-4 ${
                  daylight ? 'border-zinc-200' : 'border-zinc-800'
                }`}
              >
                <div className="flex items-center justify-between font-mono-tech text-[11px] font-bold uppercase">
                  <span className="text-purple-600 dark:text-purple-400">
                    0{activeBenefit.id} // {activeBenefit.tag}
                  </span>
                  <span className="opacity-55">
                    {activeIndex + 1} / {total}
                  </span>
                </div>

                <p
                  key={activeBenefit.id}
                  className={`animate-slide-text mt-2 max-w-xl text-xs sm:text-sm leading-relaxed ${
                    daylight ? 'text-zinc-600' : 'text-zinc-300'
                  }`}
                >
                  {activeBenefit.desc}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5">
                    {CHAPTER_BENEFITS.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`Select ${item.title}`}
                        className={`h-1.5 rounded-none transition-all duration-300 cursor-pointer ${
                          idx === activeIndex
                            ? 'w-6 bg-purple-600'
                            : 'w-2 bg-current/20 hover:bg-purple-400'
                        }`}
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setCollabModalOpen(true)}
                    className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-extrabold text-purple-600 dark:text-purple-400 uppercase hover:underline cursor-pointer"
                  >
                    <span>Request Partner Chapter Details</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          MODAL: COLLABORATE WITH INTERACTUP
         ===================================================================== */}
      {collabModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs">
          <div
            className={`animate-modal-rise relative w-full max-w-xl rounded-none border p-6 sm:p-8 shadow-2xl ${
              daylight
                ? 'border-purple-300 bg-[#faf8ff] text-zinc-950'
                : 'border-purple-500/40 bg-[#0b0814] text-white'
            }`}
          >
            <div className="flex items-center justify-between border-b border-current/10 pb-4">
              <h3 className="font-display text-xl sm:text-2xl uppercase">
                Collaborate With InteractUp
              </h3>
              <button
                type="button"
                onClick={() => setCollabModalOpen(false)}
                aria-label="Close collaboration modal"
                className="rounded-none border border-current/20 p-1.5 hover:bg-purple-600 hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-xs sm:text-sm opacity-80">
              Choose how your college or organization would like to partner with
              InteractUp&apos;s pan-India network (6,000+ members across 45+
              campuses):
            </p>

            <div className="mt-5 space-y-3">
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSe3nTzLVauoKqW4Id1f9com6kNzV_T5M8M__3EqkxrlFcV_1A/viewform"
                target="_blank"
                rel="noreferrer"
                className={`block rounded-none border p-4 transition-all hover:border-purple-500 ${
                  daylight
                    ? 'border-zinc-200 bg-white'
                    : 'border-zinc-800 bg-[#120d21]'
                }`}
              >
                <div className="flex items-center justify-between font-bold text-sm">
                  <span>College Collaboration / Campus Chapter</span>
                  <ArrowUpRight className="h-4 w-4 text-purple-500" />
                </div>
                <p className="mt-1 text-xs opacity-70">
                  Host Immersion programs, speaking/casing cohorts &amp; launch
                  InteractUp on campus
                </p>
              </a>

              <a
                href="https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0"
                target="_blank"
                rel="noreferrer"
                className={`block rounded-none border p-4 transition-all hover:border-purple-500 ${
                  daylight
                    ? 'border-zinc-200 bg-white'
                    : 'border-zinc-800 bg-[#120d21]'
                }`}
              >
                <div className="flex items-center justify-between font-bold text-sm">
                  <span>Pan-India Live Project &amp; Field Audits</span>
                  <ArrowUpRight className="h-4 w-4 text-purple-500" />
                </div>
                <p className="mt-1 text-xs opacity-70">
                  Mystery Audits, Fixed Asset Audits, Stock Audits &amp;
                  pan-India field research
                </p>
              </a>

              <a
                href="https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0"
                target="_blank"
                rel="noreferrer"
                className={`block rounded-none border p-4 transition-all hover:border-purple-500 ${
                  daylight
                    ? 'border-zinc-200 bg-white'
                    : 'border-zinc-800 bg-[#120d21]'
                }`}
              >
                <div className="flex items-center justify-between font-bold text-sm">
                  <span>Branded Competition &amp; Youth Awareness</span>
                  <ArrowUpRight className="h-4 w-4 text-purple-500" />
                </div>
                <p className="mt-1 text-xs opacity-70">
                  End-to-end flagship competitions &amp; authentic campus
                  branding across India
                </p>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}