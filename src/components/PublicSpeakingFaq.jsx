import React, { useEffect, useRef, useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const FAQ_ITEMS = [
  {
    id: 'practice-free',
    question: 'How can I practice public speaking online for free on InteractUp?',
    answerPrefix: 'Start immediately inside our free ',
    answerLinkText: '30-Second Speaker Booth',
    answerLinkHref: '#immersion',
    answerSuffix:
      ' for instant speaking diagnostics, then join weekly Fluency Batches, Turncoat debates, extempore battles, and InteractUp International meets at zero cost.',
  },
  {
    id: 'global-join',
    question: 'Can students and working professionals anywhere in the world join?',
    answer:
      'Yes. Alongside 45+ campus chapters across India, InteractUp International hosts online monthly global meets and open speaking cohorts so participants worldwide can speak, network, and collaborate across time zones.',
  },
  {
    id: 'overcome-anxiety',
    question: 'How does InteractUp help overcome stage fear and speaking anxiety?',
    answer:
      'InteractUp pairs supportive peer-led Connect Circles with progressive live speaking rounds (JAM, Debate, Mock Press, Storytelling, Theatre) and instant pace and filler-word feedback so hesitant talkers build real stage presence step by step.',
  },
  {
    id: 'partner-interactup',
    question: 'How can universities or companies partner with InteractUp?',
    answer:
      'Universities can launch an official InteractUp College Chapter for competitions, skill research, internships, and international delegations, while companies collaborate on national events, youth engagement, market research, and Pan-India live audits.',
  },
];

export default function PublicSpeakingFaq({ daylight }) {
  const [hoveredId, setHoveredId] = useState(null);
  const [pinnedId, setPinnedId] = useState(null);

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

  return (
    <section
      ref={sectionRef}
      id="public-speaking-faq"
      className={`relative w-full overflow-hidden py-24 sm:py-32 px-5 sm:px-10 border-t transition-colors duration-500 ${
        daylight
          ? 'border-zinc-200 bg-[#faf8ff] text-zinc-950'
          : 'border-zinc-800/80 bg-[#06050a] text-white'
      }`}
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* ===============================================================
              LEFT 7 COLUMNS: 4 SHARP RECTANGULAR HOVER-TO-REVEAL FAQ BOXES
             =============================================================== */}
          <div className="order-2 lg:order-1 lg:col-span-7 space-y-3.5">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = hoveredId === item.id || pinnedId === item.id;

              return (
                <div
                  key={item.id}
                  onMouseEnter={() => setHoveredId(item.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() =>
                    setPinnedId((prev) => (prev === item.id ? null : item.id))
                  }
                  style={{ transitionDelay: `${120 + idx * 80}ms` }}
                  className={`rounded-none border transition-all duration-500 ease-out cursor-pointer ${
                    inView
                      ? 'translate-x-0 opacity-100'
                      : '-translate-x-10 opacity-0'
                  } ${
                    isOpen
                      ? daylight
                        ? 'border-purple-600 bg-white shadow-[0_10px_28px_rgba(126,34,206,0.1)]'
                        : 'border-purple-500 bg-[#0e0a1a] shadow-[0_0_28px_rgba(147,51,234,0.18)]'
                      : daylight
                      ? 'border-zinc-200 bg-white hover:border-purple-500'
                      : 'border-zinc-800 bg-[#0b0814] hover:border-purple-500/60'
                  }`}
                >
                  {/* Question Row + Dynamic + / − Icon */}
                  <div className="flex items-center justify-between gap-4 px-6 py-5">
                    <h3 className="text-sm sm:text-base font-bold leading-snug">
                      {item.question}
                    </h3>

                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-none border transition-all duration-300 ${
                        isOpen
                          ? 'border-purple-600 bg-purple-600 text-white rotate-180'
                          : daylight
                          ? 'border-zinc-300 text-purple-600'
                          : 'border-zinc-700 text-purple-400'
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="h-3.5 w-3.5" />
                      ) : (
                        <Plus className="h-3.5 w-3.5" />
                      )}
                    </span>
                  </div>

                  {/* Smooth Grid-Row Hover Reveal */}
                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen
                        ? 'grid-rows-[1fr] opacity-100'
                        : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div
                        className={`border-t px-6 pb-5 pt-4 text-xs sm:text-sm leading-relaxed ${
                          daylight
                            ? 'border-zinc-100 text-zinc-600'
                            : 'border-zinc-800/80 text-zinc-300'
                        }`}
                      >
                        {item.answerPrefix ? (
                          <>
                            {item.answerPrefix}
                            <a
                              href={item.answerLinkHref}
                              onClick={(e) => e.stopPropagation()}
                              className="font-bold text-purple-600 dark:text-purple-400 underline underline-offset-4 hover:text-purple-500"
                            >
                              {item.answerLinkText}
                            </a>
                            {item.answerSuffix}
                          </>
                        ) : (
                          item.answer
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* ===============================================================
              RIGHT 5 COLUMNS: HEADING & SUBCOPY SLIDING IN FROM THE RIGHT
             =============================================================== */}
          <div className="order-1 lg:order-2 lg:col-span-5 lg:sticky lg:top-28 lg:text-right">
            <p
              style={{ transitionDelay: '80ms' }}
              className={`font-mono-tech text-[11px] font-bold tracking-[0.2em] text-purple-600 dark:text-purple-400 uppercase transition-all duration-700 ease-out ${
                inView
                  ? 'translate-x-0 opacity-100'
                  : 'translate-x-14 opacity-0'
              }`}
            >
              PUBLIC SPEAKING GUIDE &amp; FAQ
            </p>

            <h2 className="mt-3 font-display text-3xl sm:text-5xl uppercase tracking-tight leading-[1.03]">
              <span
                style={{ transitionDelay: '180ms' }}
                className={`block transition-all duration-700 ease-out ${
                  inView
                    ? 'translate-x-0 opacity-100'
                    : 'translate-x-16 opacity-0'
                }`}
              >
                LEARN &amp; PRACTICE
              </span>
              <span
                style={{ transitionDelay: '280ms' }}
                className={`block mt-1 transition-all duration-700 ease-out ${
                  inView
                    ? 'translate-x-0 opacity-100'
                    : 'translate-x-16 opacity-0'
                }`}
              >
                <span className="underline decoration-purple-600 decoration-4 underline-offset-8">
                  PUBLIC SPEAKING
                </span>{' '}
                GLOBALLY
              </span>
            </h2>

            <p
              style={{ transitionDelay: '380ms' }}
              className={`mt-5 text-sm sm:text-[15px] leading-relaxed transition-all duration-700 ease-out ${
                daylight ? 'text-zinc-600' : 'text-zinc-300'
              } ${
                inView
                  ? 'translate-x-0 opacity-100'
                  : 'translate-x-14 opacity-0'
              }`}
            >
              Everything you need to start conquering stage fear, building
              fluency, and speaking confidently on any global stage.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}