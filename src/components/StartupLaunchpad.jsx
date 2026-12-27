import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Rocket, Users, Presentation, X, CheckCircle2 } from 'lucide-react';

export default function StartupLaunchpad({ daylight }) {
  const [pitchModalOpen, setPitchModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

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

  const handleOpenPitchModal = () => {
    setSubmitted(false);
    setPitchModalOpen(true);
  };

  return (
    <>
      <section
        ref={sectionRef}
        id="startup-launch"
        className={`relative w-full overflow-hidden py-24 sm:py-32 px-5 sm:px-10 border-t transition-colors duration-500 ${
          daylight
            ? 'border-zinc-200 bg-[#faf8ff] text-zinc-950'
            : 'border-zinc-800/80 bg-[#06050a] text-white'
        }`}
      >
        <div className="mx-auto max-w-6xl">
          {/* === CENTERED EDITORIAL HEADER === */}
          <div
            className={`text-center max-w-2xl mx-auto transition-all duration-700 ease-out ${
              inView ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
          >
            <span
              className={`inline-block rounded-none border px-3.5 py-1.5 font-mono-tech text-[11px] font-bold tracking-[0.2em] uppercase ${
                daylight
                  ? 'border-purple-300 bg-purple-50 text-purple-800'
                  : 'border-purple-500/35 bg-[#120d21] text-purple-300'
              }`}
            >
              BUILDERS LAUNCHPAD
            </span>

            <h2 className="mt-4 font-display text-3xl sm:text-5xl uppercase tracking-tight">
              STARTUP{' '}
              <span className="underline decoration-purple-600 decoration-4 underline-offset-8">
                LAUNCHPAD
              </span>
            </h2>

            <p
              className={`mt-4 text-xs sm:text-sm leading-relaxed ${
                daylight ? 'text-zinc-600' : 'text-zinc-300'
              }`}
            >
              Turn theories into real execution. Co-create early-stage products
              and track operational checklists.
            </p>
          </div>

          {/* === TWO-COLUMN SHARP RECTANGULAR CARDS === */}
          <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-2">
            {/* LEFT CARD: STARTUP CHECK-IN GUIDELINES */}
            <div
              style={{ transitionDelay: '140ms' }}
              className={`rounded-none border p-7 sm:p-9 transition-all duration-700 ease-out ${
                inView
                  ? 'translate-x-0 opacity-100'
                  : '-translate-x-10 opacity-0'
              } ${
                daylight
                  ? 'border-zinc-200 bg-white'
                  : 'border-purple-500/25 bg-[#0b0814]'
              }`}
            >
              <h3 className="font-display text-xl sm:text-2xl uppercase">
                STARTUP CHECK-IN GUIDELINES
              </h3>

              <p
                className={`mt-4 text-xs sm:text-sm leading-relaxed ${
                  daylight ? 'text-zinc-600' : 'text-zinc-300'
                }`}
              >
                Our weekly peer checking session focuses on getting early
                feedback, resolving launch roadblocks, and building minimum
                viable products. Zero transactional card-swapping. Just peer
                ownership.
              </p>

              <div className="mt-6 space-y-5 border-t border-current/10 pt-6">
                <div>
                  <div className="flex items-center gap-2 font-mono-tech text-xs font-extrabold uppercase text-purple-600 dark:text-purple-400">
                    <Rocket className="h-3.5 w-3.5" />
                    <span>MVP TESTING:</span>
                  </div>
                  <p
                    className={`mt-1 text-xs sm:text-[13px] leading-relaxed ${
                      daylight ? 'text-zinc-600' : 'text-zinc-300'
                    }`}
                  >
                    Launch a functional, simple mockup of your business to the
                    community.
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-2 font-mono-tech text-xs font-extrabold uppercase text-purple-600 dark:text-purple-400">
                    <Users className="h-3.5 w-3.5" />
                    <span>CO-FOUNDER MATCHMAKING:</span>
                  </div>
                  <p
                    className={`mt-1 text-xs sm:text-[13px] leading-relaxed ${
                      daylight ? 'text-zinc-600' : 'text-zinc-300'
                    }`}
                  >
                    Interconnect with peers across engineering, medicine, law,
                    design, and business who complement your operating qualities.
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-2 font-mono-tech text-xs font-extrabold uppercase text-purple-600 dark:text-purple-400">
                    <Presentation className="h-3.5 w-3.5" />
                    <span>VENTURE PITCHING:</span>
                  </div>
                  <p
                    className={`mt-1 text-xs sm:text-[13px] leading-relaxed ${
                      daylight ? 'text-zinc-600' : 'text-zinc-300'
                    }`}
                  >
                    Share outlines and pitch files inside safe weekend
                    showcases.
                  </p>
                </div>
              </div>
            </div>

            {/* RIGHT CARD: CO-FOUNDER MATCHING PORTAL */}
            <div
              style={{ transitionDelay: '220ms' }}
              className={`flex flex-col justify-between rounded-none border p-7 sm:p-9 transition-all duration-700 ease-out ${
                inView
                  ? 'translate-x-0 opacity-100'
                  : 'translate-x-10 opacity-0'
              } ${
                daylight
                  ? 'border-zinc-200 bg-white'
                  : 'border-purple-500/25 bg-[#0b0814]'
              }`}
            >
              <div>
                <h3 className="font-display text-xl sm:text-2xl uppercase">
                  CO-FOUNDER MATCHING PORTAL
                </h3>

                <p
                  className={`mt-4 text-xs sm:text-sm leading-relaxed ${
                    daylight ? 'text-zinc-600' : 'text-zinc-300'
                  }`}
                >
                  Submit your startup idea outline and list what operational
                  skills you are seeking. Our system matches you directly with
                  compatible builder profiles.
                </p>

                {/* Operational Tags */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {[
                    'Engineering & AI',
                    'Product & UI/UX',
                    'Growth & GTM',
                    'Operations & Finance',
                    'Legal & Compliance',
                  ].map((skill) => (
                    <span
                      key={skill}
                      className={`rounded-none border px-3 py-1.5 font-mono-tech text-[10px] font-bold uppercase ${
                        daylight
                          ? 'border-zinc-200 bg-[#faf8ff] text-zinc-700'
                          : 'border-zinc-800 bg-[#120d21] text-zinc-300'
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-current/10">
                <button
                  type="button"
                  onClick={handleOpenPitchModal}
                  className="flex w-full items-center justify-center gap-2 rounded-none bg-purple-600 px-6 py-4 font-mono-tech text-xs sm:text-sm font-extrabold tracking-[0.14em] text-white uppercase shadow-[0_0_24px_rgba(147,51,234,0.35)] hover:bg-purple-500 transition-all cursor-pointer"
                >
                  <span>SUBMIT PITCH DECK</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          MODAL: SUBMIT PITCH DECK & CO-FOUNDER REQUEST
         ===================================================================== */}
      {pitchModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs">
          <div
            className={`animate-modal-rise relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-none border p-6 sm:p-8 shadow-2xl ${
              daylight
                ? 'border-purple-300 bg-[#faf8ff] text-zinc-950'
                : 'border-purple-500/40 bg-[#0b0814] text-white'
            }`}
          >
            <div className="flex items-center justify-between border-b border-current/10 pb-4">
              <h3 className="font-display text-lg sm:text-xl uppercase">
                SUBMIT PITCH DECK &amp; BUILDER BRIEF
              </h3>
              <button
                type="button"
                onClick={() => setPitchModalOpen(false)}
                aria-label="Close pitch deck modal"
                className="rounded-none border border-current/20 p-1.5 hover:bg-purple-600 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {!submitted ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="mt-5 space-y-3.5"
              >
                <div>
                  <label className="block font-mono-tech text-[10px] font-bold uppercase">
                    VENTURE / PROJECT NAME *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. CampusFlow AI"
                    className={`mt-1 w-full rounded-none border px-3.5 py-2.5 font-mono-tech text-xs outline-none ${
                      daylight
                        ? 'border-zinc-300 bg-white focus:border-purple-600'
                        : 'border-zinc-700 bg-[#120d21] focus:border-purple-400'
                    }`}
                  />
                </div>

                <div>
                  <label className="block font-mono-tech text-[10px] font-bold uppercase">
                    FOUNDER NAME &amp; WHATSAPP / EMAIL *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Your name & contact"
                    className={`mt-1 w-full rounded-none border px-3.5 py-2.5 font-mono-tech text-xs outline-none ${
                      daylight
                        ? 'border-zinc-300 bg-white focus:border-purple-600'
                        : 'border-zinc-700 bg-[#120d21] focus:border-purple-400'
                    }`}
                  />
                </div>

                <div>
                  <label className="block font-mono-tech text-[10px] font-bold uppercase">
                    SKILLS YOU ARE SEEKING IN A CO-FOUNDER *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Full-Stack Dev, UI/UX Designer, Growth"
                    className={`mt-1 w-full rounded-none border px-3.5 py-2.5 font-mono-tech text-xs outline-none ${
                      daylight
                        ? 'border-zinc-300 bg-white focus:border-purple-600'
                        : 'border-zinc-700 bg-[#120d21] focus:border-purple-400'
                    }`}
                  />
                </div>

                <div>
                  <label className="block font-mono-tech text-[10px] font-bold uppercase">
                    PITCH DECK / NOTION / GOOGLE DRIVE LINK *
                  </label>
                  <input
                    type="url"
                    required
                    placeholder="https://drive.google.com/..."
                    className={`mt-1 w-full rounded-none border px-3.5 py-2.5 font-mono-tech text-xs outline-none ${
                      daylight
                        ? 'border-zinc-300 bg-white focus:border-purple-600'
                        : 'border-zinc-700 bg-[#120d21] focus:border-purple-400'
                    }`}
                  />
                </div>

                <div>
                  <label className="block font-mono-tech text-[10px] font-bold uppercase">
                    ONE-LINE PROBLEM &amp; MVP SUMMARY
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Briefly describe what you are building and current stage..."
                    className={`mt-1 w-full rounded-none border px-3.5 py-2.5 text-xs outline-none ${
                      daylight
                        ? 'border-zinc-300 bg-white focus:border-purple-600'
                        : 'border-zinc-700 bg-[#120d21] focus:border-purple-400'
                    }`}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-none bg-purple-600 py-3.5 font-mono-tech text-xs font-extrabold tracking-wider text-white uppercase hover:bg-purple-500 transition-colors cursor-pointer"
                >
                  SUBMIT TO CO-FOUNDER PORTAL →
                </button>
              </form>
            ) : (
              <div className="mt-6 space-y-4">
                <div className="flex items-start gap-3 rounded-none border border-emerald-500/40 bg-emerald-500/10 p-4 text-emerald-500">
                  <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" />
                  <div className="text-xs leading-relaxed">
                    <strong>Pitch Outline Logged!</strong> Our Blueprint
                    Syndicate &amp; Founders Office review cohort submissions
                    for the upcoming weekend check-in showcase.
                  </div>
                </div>

                <a
                  href="https://unstop.com/competitions/be-a-co-founder-strangers-meet-and-event-hosting-interactup-1825465"
                  target="_blank"
                  rel="noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-none bg-purple-600 py-3.5 font-mono-tech text-xs font-extrabold text-white uppercase hover:bg-purple-500"
                >
                  <span>ALSO REGISTER ON UNSTOP CO-FOUNDER ARENA</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}