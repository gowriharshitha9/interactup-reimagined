import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, RotateCcw, Users, Sparkles } from 'lucide-react';

const QUESTIONS = [
  {
    step: 1,
    question: '1. WHAT IS YOUR CURRENT PROFILE?',
    key: 'profile',
    options: [
      { id: 'undergrad', label: 'Undergraduate Student (All Streams & Disciplines)' },
      { id: 'postgrad', label: 'Postgraduate or Specialized Degree (Any Field)' },
      { id: 'founder', label: 'Early Stage Founder or Entrepreneur' },
      { id: 'corporate', label: 'General Corporate Working Professional' },
      { id: 'creative', label: 'Creative Writer, Actor, or Artist' },
    ],
  },
  {
    step: 2,
    question: '2. WHAT IS YOUR HIGHEST UPSKILLING PRIORITY?',
    key: 'priority',
    options: [
      { id: 'speaking', label: 'Impromptu Speaking, Stage Fear & Fluency' },
      { id: 'branding', label: 'Personal Branding & LinkedIn Networks' },
      { id: 'wellness', label: 'Mental Wellness, Support & True Friends' },
      { id: 'casework', label: 'Structured Problem-Solving, Casework & Analytical Skills' },
      { id: 'startups', label: 'Pitching Startups & Raising Venture Funding' },
    ],
  },
  {
    step: 3,
    question: '3. WHAT IS YOUR WEEKLY COMMITMENT CAPABILITY?',
    key: 'commitment',
    options: [
      { id: 'weekly', label: 'Highly consistent: Active weekly meetings' },
      { id: 'biweekly', label: 'Flexible: Bi-weekly workshops & panels' },
      { id: 'casual', label: 'Casual: Weekend debates & open DMs' },
    ],
  },
];

// === ALL CURATED INITIATIVES (PASTE YOUR OWN FORM / WHATSAPP LINKS IN href) ===
const INITIATIVES_CATALOG = {
  fluency: {
    title: 'FLUENCY SESSIONS',
    tag: 'Free Coaching',
    desc: 'Interactive, small-group sessions led by certified trainer Mrs. Shweta Shukla to eliminate public speaking anxiety and stage fear. (Commitment: Weekly batches)',
    href: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
  },
  theatre: {
    title: 'THEATRE & CREATIVE ARTS',
    tag: 'Free',
    desc: 'Our creative theatre collective built for scriptwriters, actors, and artists to express their voices and conquer speaking anxiety. (Commitment: Weekend practice)',
    href: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
  },
  weekendDebates: {
    title: 'WEEKEND ACTIVE SHOWCASES',
    tag: 'Free Community',
    desc: 'Interactive weekend debates, speech contests, and open fluency rounds. Your direct gateway to the exclusive community Inner Circle. (Commitment: Every Weekend)',
    href: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
  },
  linkedin: {
    title: 'LINKEDIN PERSONAL BRANDING',
    tag: 'Paid (2500 Rs)',
    desc: 'A collaborative, ego-free mastermind group to build organic LinkedIn visibility, create confident personal brands, and upskill. (Commitment: Lifetime Access)',
    href: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
  },
  mindNutrients: {
    title: 'MIND NUTRIENTS',
    tag: 'Invite Only',
    desc: 'An invite-only peer-learning network where student builders take turns teaching complex modern topics (AI, personal growth) to the group. (Commitment: Weekly Sessions)',
    href: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
  },
  connectCircle: {
    title: 'CONNECT CIRCLE WELLNESS',
    tag: 'Free',
    desc: 'Curated emotional wellness circles of 10–12 supportive peers to share stories, beat academic burnout, and build authentic friendships. (Commitment: Weekly Mixers)',
    href: 'https://docs.google.com/forms/d/e/1FAIpQLSe3nTzLVauoKqW4Id1f9com6kNzV_T5M8M__3EqkxrlFcV_1A/viewform',
  },
  casingChallenge: {
    title: 'SOFT SKILLS CASING & FIELD AUDITS',
    tag: 'Free + Stipend Tracks',
    desc: 'Solve real corporate case problems and execute pan-India live field audits in collaborative 3-member cohorts. (Commitment: Bi-weekly Sprints)',
    href: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
  },
  blueprintSyndicate: {
    title: 'BLUEPRINT SYNDICATE & STARTUP LAB',
    tag: 'Free Venture Track',
    desc: 'Co-create business models, test ideas internationally, and pitch in national co-founder & venture challenges. (Commitment: Flexible Sprints)',
    href: 'https://unstop.com/competitions/be-a-co-founder-strangers-meet-and-event-hosting-interactup-1825465',
  },
  professionalsChapter: {
    title: 'PROFESSIONALS CITY & CORPORATE CHAPTERS',
    tag: 'Free Network',
    desc: 'Domain-specific online & offline networking meetups, cross-industry referrals, and wealth-building circles for working professionals.',
    href: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
  },
};

function getCuratedMatches({ profile, priority, commitment }) {
  const keys = new Set();

  if (priority === 'speaking') {
    keys.add('fluency');
    if (profile === 'creative') keys.add('theatre');
    keys.add('weekendDebates');
    if (commitment === 'weekly' && profile !== 'creative') {
      keys.add('theatre');
    }
  } else if (priority === 'branding') {
    keys.add('linkedin');
    keys.add('mindNutrients');
    if (profile === 'corporate') keys.add('professionalsChapter');
  } else if (priority === 'wellness') {
    keys.add('connectCircle');
    keys.add('weekendDebates');
    if (profile === 'creative') keys.add('theatre');
  } else if (priority === 'casework') {
    keys.add('casingChallenge');
    keys.add('mindNutrients');
    if (profile === 'corporate') keys.add('professionalsChapter');
  } else if (priority === 'startups') {
    keys.add('blueprintSyndicate');
    keys.add('linkedin');
    keys.add('mindNutrients');
  }

  if (keys.size < 2) {
    keys.add('weekendDebates');
  }

  return Array.from(keys).map((k) => INITIATIVES_CATALOG[k]);
}

export default function CircleMatchmaker({ daylight }) {
  const [quizStarted, setQuizStarted] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState({});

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
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const isCompleted = stepIndex >= QUESTIONS.length;
  const currentQuestion = QUESTIONS[stepIndex];

  const progressPercent = isCompleted
    ? 100
    : Math.round(((stepIndex + 1) / QUESTIONS.length) * 100);

  const handleSelectOption = (key, optionId) => {
    const updated = { ...answers, [key]: optionId };
    setAnswers(updated);
    setStepIndex((prev) => prev + 1);
  };

  const handleRestart = () => {
    setAnswers({});
    setStepIndex(0);
  };

  const matchedInitiatives = isCompleted ? getCuratedMatches(answers) : [];

  return (
    <section
      ref={sectionRef}
      id="circle-matches"
      className={`relative w-full overflow-hidden py-24 sm:py-32 px-5 sm:px-10 border-t transition-colors duration-500 ${
        daylight
          ? 'border-purple-200/70 bg-[#faf8ff] text-zinc-950'
          : 'border-purple-500/20 bg-[#06050a] text-white'
      }`}
    >
      <div className="mx-auto max-w-4xl">
        {/* === SLIDING EDITORIAL HEADER + TAKE THE QUIZ LAUNCHER === */}
        <div className="text-left">
          

          <h2
            style={{ transitionDelay: '180ms' }}
            className={`mt-3 font-display text-3xl sm:text-5xl uppercase tracking-tight transition-all duration-700 ease-out ${
              inView ? 'translate-x-0 opacity-100' : '-translate-x-14 opacity-0'
            }`}
          >
            FIND YOUR PERFECT{' '}
            <span className="underline decoration-purple-600 decoration-4 underline-offset-8">
              CIRCLE
            </span>
          </h2>

          <p
            style={{ transitionDelay: '300ms' }}
            className={`mt-4 max-w-2xl text-sm sm:text-base leading-relaxed transition-all duration-700 ease-out ${
              daylight ? 'text-zinc-600' : 'text-zinc-300'
            } ${
              inView ? 'translate-x-0 opacity-100' : '-translate-x-12 opacity-0'
            }`}
          >
            Answer 3 brief questions to determine which InteractUp initiatives
            suit your immediate goals.
          </p>

          {!quizStarted && (
            <div
              style={{ transitionDelay: '420ms' }}
              className={`mt-8 transition-all duration-700 ease-out ${
                inView
                  ? 'translate-x-0 opacity-100'
                  : '-translate-x-12 opacity-0'
              }`}
            >
              <button
                type="button"
                onClick={() => setQuizStarted(true)}
                className="inline-flex items-center gap-3 rounded-none bg-purple-600 px-8 py-4 font-mono-tech text-xs sm:text-sm font-extrabold tracking-[0.16em] text-white uppercase shadow-[0_0_28px_rgba(147,51,234,0.4)] hover:bg-purple-500 hover:translate-x-1 transition-all cursor-pointer"
              >
                <span>TAKE THE QUIZ</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        {/* === SHARP RECTANGULAR QUIZ CARD STAGE === */}
        {quizStarted && (
          <div
            className={`animate-modal-rise mt-10 rounded-none border p-6 sm:p-10 transition-colors ${
              daylight
                ? 'border-purple-300 bg-white shadow-[0_14px_40px_rgba(88,28,135,0.08)]'
                : 'border-purple-500/35 bg-[#0b0814] shadow-[0_20px_50px_rgba(0,0,0,0.65)]'
            }`}
          >
            {/* Sharp Rectangular Progress Bar */}
            <div className="flex items-center justify-between font-mono-tech text-[11px] font-bold uppercase mb-2">
              <span className="text-purple-500">
                {isCompleted ? 'MATCH COMPLETE' : `QUESTION 0${stepIndex + 1} OF 03`}
              </span>
              <span className="opacity-65">{progressPercent}%</span>
            </div>

            <div
              className={`h-2 w-full overflow-hidden rounded-none ${
                daylight ? 'bg-purple-100' : 'bg-zinc-800'
              }`}
            >
              <div
                style={{ width: `${progressPercent}%` }}
                className="h-full rounded-none bg-gradient-to-r from-purple-600 to-violet-500 transition-all duration-500"
              />
            </div>

            {/* === QUIZ STEPS (1 to 3) === */}
            {!isCompleted ? (
              <div key={currentQuestion.step} className="mt-8 animate-slide-text">
                <h3 className="font-display text-lg sm:text-2xl uppercase tracking-wide">
                  {currentQuestion.question}
                </h3>

                <div className="mt-6 space-y-3">
                  {currentQuestion.options.map((opt, idx) => (
                    <button
                      key={opt.id}
                      type="button"
                      style={{ animationDelay: `${idx * 65}ms` }}
                      onClick={() =>
                        handleSelectOption(currentQuestion.key, opt.id)
                      }
                      className={`animate-slide-text group flex w-full items-center justify-between rounded-none border px-5 py-4 text-left text-xs sm:text-sm font-semibold transition-all duration-200 hover:translate-x-1.5 cursor-pointer ${
                        daylight
                          ? 'border-purple-200 bg-[#faf8ff] text-zinc-900 hover:border-purple-600 hover:bg-purple-50'
                          : 'border-purple-500/25 bg-[#110c20] text-zinc-100 hover:border-purple-400 hover:bg-purple-950/45'
                      }`}
                    >
                      <span>{opt.label}</span>
                      <span className="font-mono-tech text-[11px] font-bold text-purple-500 opacity-0 transition-opacity group-hover:opacity-100">
                        SELECT →
                      </span>
                    </button>
                  ))}
                </div>

                {stepIndex > 0 && (
                  <div className="mt-7 flex justify-between items-center font-mono-tech text-xs">
                    <button
                      type="button"
                      onClick={() => setStepIndex((prev) => prev - 1)}
                      className="opacity-70 hover:opacity-100 hover:text-purple-500 uppercase cursor-pointer"
                    >
                      ← Previous Question
                    </button>
                    <span className="opacity-50">
                      STEP 0{stepIndex + 1} / 03
                    </span>
                  </div>
                )}
              </div>
            ) : (
              /* === CURATED INITIATIVES MATCH RESULTS (SHARP RECTANGLES) === */
              <div className="mt-8 animate-modal-rise">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-lg sm:text-2xl uppercase">
                    YOUR CURATED INITIATIVES MATCH
                  </h3>
                  <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-bold text-purple-500 uppercase">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>{matchedInitiatives.length} MATCHES FOUND</span>
                  </span>
                </div>

                <div className="mt-6 space-y-4">
                  {matchedInitiatives.map((item, idx) => (
                    <div
                      key={item.title}
                      style={{ animationDelay: `${idx * 110}ms` }}
                      className={`animate-slide-text rounded-none border-l-4 border-l-purple-600 border p-5 sm:p-6 transition-all hover:translate-x-1 ${
                        daylight
                          ? 'border-purple-200 bg-[#faf8ff]'
                          : 'border-purple-500/35 bg-[#110c21]'
                      }`}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <h4 className="font-display text-base sm:text-lg uppercase">
                          {item.title}
                        </h4>
                        <span
                          className={`rounded-none border px-3 py-1 font-mono-tech text-[11px] font-bold uppercase ${
                            daylight
                              ? 'border-purple-300 bg-purple-100 text-purple-950'
                              : 'border-purple-500/35 bg-purple-500/15 text-purple-300'
                          }`}
                        >
                          {item.tag}
                        </span>
                      </div>

                      <p
                        className={`mt-2.5 text-xs sm:text-sm leading-relaxed ${
                          daylight ? 'text-zinc-600' : 'text-zinc-300'
                        }`}
                      >
                        {item.desc}
                      </p>

                      <div className="mt-5">
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 rounded-none bg-purple-600 px-5 py-2.5 font-mono-tech text-xs font-extrabold tracking-wider text-white uppercase shadow-[0_0_20px_rgba(147,51,234,0.3)] hover:bg-purple-500 transition-all"
                        >
                          <span>QUICK REGISTER</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Active Peers Online Strip */}
                <div
                  className={`mt-8 border-t pt-6 ${
                    daylight ? 'border-purple-200' : 'border-purple-500/20'
                  }`}
                >
                  <div className="flex items-center gap-2 font-mono-tech text-xs font-extrabold uppercase">
                    <span className="h-2 w-2 rounded-none bg-emerald-500 animate-pulse" />
                    <span>ACTIVE PEERS ONLINE NOW MATCHING YOUR PROFILE</span>
                  </div>
                  <p
                    className={`mt-1.5 text-xs ${
                      daylight ? 'text-zinc-600' : 'text-zinc-400'
                    }`}
                  >
                    Connect casually with these student builders on WhatsApp to
                    discuss upskilling or attend a weekend table together.
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href="https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-none bg-purple-600 px-6 py-3 font-mono-tech text-xs font-extrabold text-white uppercase hover:bg-purple-500 transition-all"
                    >
                      <Users className="h-4 w-4" />
                      <span>Join Matched Circle on WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleRestart}
                      className={`inline-flex items-center gap-2 rounded-none border px-6 py-3 font-mono-tech text-xs font-extrabold uppercase transition-all cursor-pointer ${
                        daylight
                          ? 'border-purple-300 bg-white text-zinc-900 hover:border-purple-600'
                          : 'border-purple-500/35 bg-[#151026] text-white hover:border-purple-400'
                      }`}
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>RESTART QUIZ</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}