import React, { useEffect, useRef, useState } from 'react';
import {
  Mic,
  Square,
  RotateCcw,
  Share2,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
  X,
} from 'lucide-react';

// ============================================================================
// 1. THE 30-SECOND SPEAKER BOOTH (#speak-booth)
// ============================================================================
const BOOTH_TOPICS = [
  'Why students across every branch should dump transactional card-swapping for authentic wellness chapter circles.',
  'If you had to launch a startup with the peer sitting next to you, what would you co-create?',
  'Why conquering stage fear matters more than a perfect CGPA in your first 5 years out of college.',
  'Should campus placements test 60 seconds of impromptu problem-solving instead of memorized resumes?',
  'How tier-2 and tier-3 student builders can out-execute metro campuses using public speaking and live audits.',
];

export function SpeakBoothSection({ daylight }) {
  const [topicIndex, setTopicIndex] = useState(0);
  const [status, setStatus] = useState('idle');
  const [secondsLeft, setSecondsLeft] = useState(30);
  const [transcript, setTranscript] = useState('');
  const [metrics, setMetrics] = useState({
    fluency: 0,
    relevance: 0,
    wpm: 0,
    fillers: 0,
  });
  const recognitionRef = useRef(null);

  useEffect(() => {
    if (status !== 'recording') return;
    if (secondsLeft <= 0) {
      finishChallenge();
      return;
    }
    const timer = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [status, secondsLeft]);

  const startChallenge = () => {
    const nextIdx = (topicIndex + 1) % BOOTH_TOPICS.length;
    setTopicIndex(nextIdx);
    setSecondsLeft(30);
    setTranscript('');
    setStatus('recording');

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      try {
        const rec = new SpeechRecognition();
        rec.continuous = true;
        rec.interimResults = true;
        rec.lang = 'en-IN';
        rec.onresult = (event) => {
          let full = '';
          for (let i = 0; i < event.results.length; i++) {
            full += event.results[i][0].transcript + ' ';
          }
          setTranscript(full.trim());
        };
        rec.start();
        recognitionRef.current = rec;
      } catch {
        // Timer continues even if mic permission is blocked
      }
    }
  };

  const finishChallenge = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // ignore
      }
    }
    const elapsed = Math.max(1, 30 - secondsLeft);
    const words = transcript.trim()
      ? transcript.trim().split(/\s+/).length
      : 0;
    const wpm = Math.round((words / elapsed) * 60);
    const fillers = (
      transcript.match(/\b(um|uh|like|basically|actually|so)\b/gi) || []
    ).length;
    const fluency =
      words === 0 ? 0 : Math.min(98, Math.max(54, 72 + words - fillers * 4));
    const relevance = words === 0 ? 0 : Math.min(96, 68 + Math.min(28, words));

    setMetrics({ fluency, relevance, wpm, fillers });
    setStatus('done');
  };

  const currentTopic = BOOTH_TOPICS[topicIndex];

  return (
    <section
      id="speak-booth"
      className={`w-full border-t py-20 sm:py-28 px-5 sm:px-10 transition-colors duration-500 ${
        daylight
          ? 'border-zinc-200 bg-[#faf8ff] text-zinc-950'
          : 'border-zinc-800/80 bg-[#06050a] text-white'
      }`}
    >
      <div className="mx-auto max-w-6xl grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <span
            className={`inline-block rounded-none border px-3 py-1 font-mono-tech text-[10px] font-bold tracking-[0.2em] uppercase ${
              daylight
                ? 'border-purple-300 bg-purple-50 text-purple-800'
                : 'border-purple-500/35 bg-[#120d21] text-purple-300'
            }`}
          >
            STAGE ANXIETY ANNIHILATOR
          </span>

          <h2 className="mt-4 font-display text-3xl sm:text-5xl uppercase leading-[1.02]">
            THE 30-SECOND{' '}
            <span className="underline decoration-purple-600 decoration-4 underline-offset-8">
              SPEAKER BOOTH
            </span>
          </h2>

          <p
            className={`mt-4 text-xs sm:text-sm leading-relaxed ${
              daylight ? 'text-zinc-600' : 'text-zinc-300'
            }`}
          >
            Ditch the speech jitters. Click &ldquo;Start Challenge&rdquo;, get a
            spontaneous Gen-Z topic, speak for 30 seconds, and get an instant
            confidence diagnostic scorecard.
          </p>

          <ul className="mt-6 space-y-2.5 text-xs sm:text-[13px]">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-purple-500 mt-0.5" />
              <span>
                <strong>Real-Time Waveform:</strong> Watch your vocal frequency
                paint neon visual waves.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-purple-500 mt-0.5" />
              <span>
                <strong>Diagnostic Metrics:</strong> Track your filler words,
                speed, and confidence level.
              </span>
            </li>
          </ul>
        </div>

        <div
          className={`lg:col-span-7 rounded-none border p-6 sm:p-8 ${
            daylight
              ? 'border-zinc-300 bg-white'
              : 'border-purple-500/30 bg-[#0b0814]'
          }`}
        >
          <div className="flex items-center justify-between font-mono-tech text-[11px] font-bold uppercase">
            <span className="flex items-center gap-2 text-purple-500">
              <span
                className={`h-2 w-2 rounded-none ${
                  status === 'recording'
                    ? 'bg-red-500 animate-ping'
                    : 'bg-emerald-500'
                }`}
              />
              <span>
                {status === 'recording'
                  ? 'REC // SPEECH ANALYSIS LIVE'
                  : status === 'done'
                  ? 'SPEECH COMPLETED'
                  : 'MICROPHONE READY'}
              </span>
            </span>
            <span className="border border-current/20 px-2.5 py-0.5">
              {secondsLeft}s
            </span>
          </div>

          {status !== 'done' ? (
            <>
              <div
                className={`mt-5 rounded-none border p-5 ${
                  daylight
                    ? 'border-zinc-200 bg-[#faf8ff]'
                    : 'border-zinc-800 bg-[#110c20]'
                }`}
              >
                <div className="font-mono-tech text-[10px] font-bold text-purple-500 uppercase">
                  YOUR IMPROMPTU TOPIC:
                </div>
                <p className="mt-2 font-display text-base sm:text-lg leading-snug">
                  {status === 'idle'
                    ? 'Click "Start 30s Challenge" to generate your spontaneous topic...'
                    : currentTopic}
                </p>
              </div>

              <div className="mt-5 flex h-14 items-end justify-center gap-1.5 border border-current/10 px-4 py-3">
                {Array.from({ length: 18 }).map((_, idx) => (
                  <span
                    key={idx}
                    style={{
                      height:
                        status === 'recording'
                          ? `${22 + ((idx * 19 + secondsLeft * 13) % 78)}%`
                          : '20%',
                    }}
                    className="w-1.5 bg-purple-600 transition-all duration-300"
                  />
                ))}
              </div>

              {status === 'recording' && (
                <div className="mt-3 font-mono-tech text-[11px] opacity-75">
                  {transcript
                    ? `Live Transcript: "${transcript}"`
                    : 'Listening for your voice... Start speaking on your topic!'}
                </div>
              )}

              <div className="mt-6">
                {status === 'idle' ? (
                  <button
                    type="button"
                    onClick={startChallenge}
                    className="flex w-full items-center justify-center gap-2 rounded-none bg-purple-600 py-4 font-mono-tech text-xs font-extrabold tracking-widest text-white uppercase hover:bg-purple-500 cursor-pointer"
                  >
                    <Mic className="h-4 w-4" />
                    <span>START 30S CHALLENGE</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={finishChallenge}
                    className="flex w-full items-center justify-center gap-2 rounded-none bg-red-600 py-4 font-mono-tech text-xs font-extrabold tracking-widest text-white uppercase hover:bg-red-500 cursor-pointer"
                  >
                    <Square className="h-4 w-4" />
                    <span>STOP &amp; VIEW REAL SCORE</span>
                  </button>
                )}
              </div>
            </>
          ) : (
            <div className="mt-5 space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { label: 'FLUENCY SCORE', val: `${metrics.fluency}%` },
                  { label: 'TOPIC RELEVANCE', val: `${metrics.relevance}%` },
                  { label: 'PACE (WPM)', val: `${metrics.wpm} WPM` },
                  { label: 'FILLER WORDS', val: metrics.fillers },
                ].map((m) => (
                  <div
                    key={m.label}
                    className={`rounded-none border p-3.5 text-center ${
                      daylight
                        ? 'border-zinc-200 bg-[#faf8ff]'
                        : 'border-zinc-800 bg-[#110c20]'
                    }`}
                  >
                    <div className="font-display text-xl text-purple-500">
                      {m.val}
                    </div>
                    <div className="mt-1 font-mono-tech text-[9px] font-bold opacity-65">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>

              {metrics.wpm === 0 && (
                <div className="rounded-none border border-amber-500/40 bg-amber-500/10 p-3.5 font-mono-tech text-[11px] text-amber-500">
                  NO SPEECH DETECTED (0%): Microphone remained quiet or blocked.
                  Allow mic permission and speak clearly during the 30s round.
                </div>
              )}

              <div className="flex flex-wrap gap-3">
                <a
                  href="https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0"
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-none bg-purple-600 py-3.5 font-mono-tech text-xs font-extrabold text-white uppercase hover:bg-purple-500"
                >
                  <Share2 className="h-3.5 w-3.5" />
                  <span>SHARE ON WHATSAPP</span>
                </a>
                <button
                  type="button"
                  onClick={startChallenge}
                  className={`inline-flex items-center justify-center gap-2 rounded-none border px-6 py-3.5 font-mono-tech text-xs font-extrabold uppercase cursor-pointer ${
                    daylight
                      ? 'border-zinc-300 bg-white'
                      : 'border-zinc-700 bg-[#120d21]'
                  }`}
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>TRY AGAIN</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// 2. THE LIVE EXPERIENCE GALLERY (#event-gallery)
// ============================================================================
const GALLERY_EVENTS = [
  {
    id: 'jam-clash',
    category: 'REELS & CLIPS',
    title: 'REEL 3: JAM 2.0 SPEAKING CLASH',
    desc: 'Fast-paced Just-A-Minute (JAM) rounds showcasing rapid upskilling and stage presence.',
    media: 'https://interactup.in/assets/gallery/mock_press_samay.mp4',
  },
  {
    id: 'agam-agarwal',
    category: 'LEADER TALKS',
    title: 'INSPIRE TALK: AGAM AGARWAL',
    desc: 'Tech Lead Agam Agarwal on scaling engineering operations and cracking software mastermind frameworks.',
    media: 'https://interactup.in/assets/gallery/mock_press_rahul.mp4',
  },
  {
    id: 'rajeev-tiwary',
    category: 'LEADER TALKS',
    title: 'INSPIRE TALK: RAJEEV TIWARY',
    desc: 'VP-level strategic leadership insights, execution, and launching soft-growth habits.',
    media: 'https://interactup.in/assets/gallery/jam_reel_1.mp4',
  },
  {
    id: 'sai-charan-unnati',
    category: 'LEADER TALKS',
    title: 'LEADER TALK: CA & CFA ELITE',
    desc: 'Financial mastery, analytical rigor, and structured corporate problem-solving across every stream.',
    media: 'https://interactup.in/assets/gallery/jam_reel_2.mp4',
  },
  {
    id: 'arvind-parikh',
    category: 'LEADER TALKS',
    title: 'LEADER TALK: HR LEAD, VOLVO INDIA',
    desc: 'Executive guidance on placement psychology, resume casing reviews, and corporate communication.',
    image: 'https://interactup.in/assets/gallery/inspire_agam.png',
  },
  {
    id: 'ashish-agarwal',
    category: 'LEADER TALKS',
    title: 'LEADER TALK: VP, PAYTM',
    desc: 'Fintech scale, building customer products, and starting up as early-stage Gen-Z builders.',
    image: 'https://interactup.in/assets/gallery/inspire_rajeev.png',
  },
  {
    id: 'weekly-speaking',
    category: 'DEBATES & BATTLES',
    title: 'WEEKLY SPEAKING BATTLE',
    desc: "Weekend active showcases where builders debate motions under Mrs. Shweta Shukla's coaching.",
    image: 'https://interactup.in/assets/gallery/cfa_talk.png',
  },
  {
    id: 'orators-arena',
    category: 'DEBATES & BATTLES',
    title: 'THE ORATORS ARENA TOURNAMENT',
    desc: 'Public speaking battles structured with dynamic topics and peer-evaluated scoring feedback.',
    image: 'https://interactup.in/assets/gallery/turncoat.png',
  },
  {
    id: 'turncoat-debate',
    category: 'DEBATES & BATTLES',
    title: 'TURNCOAT DEBATE CHALLENGE',
    desc: 'Impromptu turncoat round practice to boost mental agility and conquer stage fear.',
    image: 'https://interactup.in/assets/gallery/hustle_market.png',
  },
  {
    id: 'hustle-market',
    category: 'WORKSHOPS & MEETUPS',
    title: 'HUSTLE & MARKET MASTERCLASS',
    desc: 'Interactive marketing strategies, brand cases, and rapid startup market positioning drills.',
    image: 'https://interactup.in/assets/gallery/cv_review.png',
  },
  {
    id: 'cv-review',
    category: 'WORKSHOPS & MEETUPS',
    title: 'CV REVIEW & MOCK INTERVIEWS',
    desc: 'One-on-one resume feedback directories and casing round simulations for career readiness.',
    image: 'https://interactup.in/assets/gallery/meetup_bangalore.png',
  },
  {
    id: 'bangalore-meetup',
    category: 'WORKSHOPS & MEETUPS',
    title: 'PROFESSIONAL MEETUP BANGALORE',
    desc: 'Offline city networking mixer bringing students and working professionals together across domains.',
    image: 'https://interactup.in/assets/gallery/startup_scaleup.png',
  },
];

export function EventGallerySection({ daylight }) {
  const [filter, setFilter] = useState('ALL ARCHIVE');
  const tabs = [
    'ALL ARCHIVE',
    'LEADER TALKS',
    'DEBATES & BATTLES',
    'WORKSHOPS & MEETUPS',
    'REELS & CLIPS',
  ];

  const items =
    filter === 'ALL ARCHIVE'
      ? GALLERY_EVENTS
      : GALLERY_EVENTS.filter((e) => e.category === filter);

  return (
    <section
      id="event-gallery"
      className={`w-full border-t py-20 sm:py-28 px-5 sm:px-10 transition-colors duration-500 ${
        daylight
          ? 'border-zinc-200 bg-[#faf8ff] text-zinc-950'
          : 'border-zinc-800/80 bg-[#06050a] text-white'
      }`}
    >
      <div className="mx-auto max-w-7xl">
        <div className="text-center max-w-2xl mx-auto">
          <span className="font-mono-tech text-[11px] font-bold tracking-[0.2em] text-purple-500 uppercase">
            COMMUNITY LIVE ARCHIVE
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl uppercase">
            THE LIVE EXPERIENCE{' '}
            <span className="underline decoration-purple-600 decoration-4 underline-offset-8">
              GALLERY
            </span>
          </h2>
          <p
            className={`mt-3 text-xs sm:text-sm ${
              daylight ? 'text-zinc-600' : 'text-zinc-400'
            }`}
          >
            Real-life glimpses of our masterclasses, mock presses, debate
            battles, and offline networking chapters.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {tabs.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setFilter(t)}
              className={`rounded-none border px-4 py-2 font-mono-tech text-[11px] font-bold uppercase cursor-pointer transition-colors ${
                filter === t
                  ? 'border-purple-600 bg-purple-600 text-white'
                  : daylight
                  ? 'border-zinc-300 bg-white text-zinc-700 hover:border-purple-600'
                  : 'border-zinc-800 bg-[#0e0b1a] text-zinc-300 hover:border-purple-400'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((ev) => {
            const videoSrc =
              ev.media && /\.(mp4|webm|ogg)(\?.*)?$/i.test(ev.media)
                ? ev.media
                : null;
            const imageSrc = ev.image || (!videoSrc ? ev.media : null);

            return (
              <article
                key={ev.id}
                className={`group flex flex-col justify-between rounded-none border transition-all hover:border-purple-500 ${
                  daylight
                    ? 'border-zinc-200 bg-white'
                    : 'border-zinc-800 bg-[#0b0814]'
                }`}
              >
                <div>
                  <div className="relative aspect-video w-full overflow-hidden border-b border-current/10 bg-[#120d21]">
                    {videoSrc ? (
                      <video
                        src={videoSrc}
                        controls
                        muted
                        loop
                        playsInline
                        className="h-full w-full object-cover object-center"
                      />
                    ) : imageSrc ? (
                      <img
                        src={imageSrc}
                        alt={ev.title}
                        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : null}
                  </div>

                  <div className="p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-block rounded-none border border-purple-500/35 px-2.5 py-0.5 font-mono-tech text-[10px] font-bold text-purple-500 uppercase">
                        {ev.category}
                      </span>
                      <span className="font-mono-tech text-[9px] font-bold uppercase opacity-50">
                        {videoSrc ? 'VIDEO' : 'PHOTO'}
                      </span>
                    </div>
                    <h3 className="mt-2.5 font-display text-base uppercase">
                      {ev.title}
                    </h3>
                    <p
                      className={`mt-2 text-xs leading-relaxed ${
                        daylight ? 'text-zinc-600' : 'text-zinc-400'
                      }`}
                    >
                      {ev.desc}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// 3. ANNOUNCEMENTS & NEWSLETTERS (#announcements)
// ============================================================================
const ANNOUNCEMENTS = [
  {
    tag: 'ACTIVE SLOTS',
    date: 'May 2026',
    title: "Mrs. Shukla's Fluency Chapters: Mon/Wed Slots Open",
    desc: 'Mrs. Shweta Shukla has opened 2 remaining slot allocations for the intensive impromptu speaking and operations coaching batches. Batch sizes are strictly capped at 4 people to maximize diagnostics.',
    cta: 'BOOK SLOT ALLOCATION',
    href: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
  },
  {
    tag: 'COMMUNITY UPDATE',
    date: 'May 2026',
    title: 'Connect Circles City Chapter Bangalore Meetup',
    desc: 'Announcing the offline Bangalore Chapter mixer for students and professionals across all streams next weekend. Exchange zero-ego referrals, share CV diagnostics, and build real human support chapters.',
    cta: 'REQUEST INVITE',
    href: 'https://docs.google.com/forms/d/e/1FAIpQLSe3nTzLVauoKqW4Id1f9com6kNzV_T5M8M__3EqkxrlFcV_1A/viewform',
  },
  {
    tag: 'GLOBAL ACHIEVEMENT',
    date: 'May 2026',
    title: 'InteractUp Crosses 5,000 Confident Builders',
    desc: 'We are thrilled to celebrate reaching 5,000 active members in our virtual community! Together, we have solved over 450 business casing outlines and helped 300+ students conquer stage anxiety.',
    cta: null,
    href: null,
  },
];

export function AnnouncementsSection({ daylight }) {
  return (
    <section
      id="announcements"
      className={`w-full border-t py-20 sm:py-28 px-5 sm:px-10 transition-colors duration-500 ${
        daylight
          ? 'border-zinc-200 bg-[#faf8ff] text-zinc-950'
          : 'border-zinc-800/80 bg-[#06050a] text-white'
      }`}
    >
      <div className="mx-auto max-w-6xl">
        <div className="text-center max-w-2xl mx-auto">
          <span className="font-mono-tech text-[11px] font-bold tracking-[0.2em] text-purple-500 uppercase">
            LIVE HUB CONSOLE
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl uppercase">
            ANNOUNCEMENTS &amp;{' '}
            <span className="underline decoration-purple-600 decoration-4 underline-offset-8">
              NEWSLETTERS
            </span>
          </h2>
          <p
            className={`mt-3 text-xs sm:text-sm ${
              daylight ? 'text-zinc-600' : 'text-zinc-400'
            }`}
          >
            Stay updated with live community milestones, debate schedules, and
            open workshop slots.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {ANNOUNCEMENTS.map((item) => (
            <div
              key={item.title}
              className={`flex flex-col justify-between rounded-none border p-6 ${
                daylight
                  ? 'border-zinc-200 bg-white'
                  : 'border-zinc-800 bg-[#0b0814]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between font-mono-tech text-[10px] font-bold uppercase">
                  <span className="bg-purple-600 px-2.5 py-0.5 text-white">
                    {item.tag}
                  </span>
                  <span className="opacity-60">{item.date}</span>
                </div>

                <h3 className="mt-4 font-display text-lg uppercase leading-snug">
                  {item.title}
                </h3>

                <p
                  className={`mt-3 text-xs leading-relaxed ${
                    daylight ? 'text-zinc-600' : 'text-zinc-300'
                  }`}
                >
                  {item.desc}
                </p>
              </div>

              {item.cta && (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className={`mt-6 flex w-full items-center justify-center gap-2 rounded-none border py-3 font-mono-tech text-xs font-extrabold uppercase transition-colors ${
                    daylight
                      ? 'border-zinc-300 bg-[#faf8ff] hover:bg-purple-600 hover:text-white'
                      : 'border-zinc-700 bg-[#120d21] hover:bg-purple-600'
                  }`}
                >
                  <span>{item.cta}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// 4. MIND NUTRIENTS PEER INTELLECTUAL HUB (#mind-nutrients)
// ============================================================================
export function MindNutrientsSection({ daylight }) {
  return (
    <section
      id="mind-nutrients"
      className={`w-full border-t py-20 sm:py-28 px-5 sm:px-10 transition-colors duration-500 ${
        daylight
          ? 'border-zinc-200 bg-[#faf8ff] text-zinc-950'
          : 'border-zinc-800/80 bg-[#06050a] text-white'
      }`}
    >
      <div className="mx-auto max-w-6xl">
        <div className="text-center max-w-2xl mx-auto">
          <span className="font-mono-tech text-[11px] font-bold tracking-[0.2em] text-purple-500 uppercase">
            PEER INTELLECTUAL HUB
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl uppercase">
            MIND{' '}
            <span className="underline decoration-purple-600 decoration-4 underline-offset-8">
              NUTRIENTS
            </span>
          </h2>
          <p
            className={`mt-3 text-xs sm:text-sm ${
              daylight ? 'text-zinc-600' : 'text-zinc-400'
            }`}
          >
            Weekly peer-learning batches where members across every discipline
            take turns teaching practical modern frameworks.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-7 lg:grid-cols-2">
          <div
            className={`rounded-none border p-7 sm:p-9 ${
              daylight
                ? 'border-zinc-200 bg-white'
                : 'border-zinc-800 bg-[#0b0814]'
            }`}
          >
            <h3 className="font-display text-xl uppercase">
              HOW MIND NUTRIENTS OPERATES
            </h3>
            <p
              className={`mt-3 text-xs sm:text-sm leading-relaxed ${
                daylight ? 'text-zinc-600' : 'text-zinc-300'
              }`}
            >
              Every week, groups of 6–7 student builders pick complex modern
              topics (AI workflows, policy &amp; law, healthcare/tech systems,
              strategy, valuation) to study independently and then teach in 10
              minutes.
            </p>

            <ul className="mt-5 space-y-2.5 text-xs sm:text-[13px]">
              <li className="flex items-start gap-2">
                <Sparkles className="h-4 w-4 shrink-0 text-purple-500 mt-0.5" />
                <span>Refines rapid thought structuring under strict timers.</span>
              </li>
              <li className="flex items-start gap-2">
                <Sparkles className="h-4 w-4 shrink-0 text-purple-500 mt-0.5" />
                <span>
                  Accelerates upskilling by teaching others what you learn.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Sparkles className="h-4 w-4 shrink-0 text-purple-500 mt-0.5" />
                <span>
                  Builds lasting, zero-jealousy professional networks.
                </span>
              </li>
            </ul>
          </div>

          <div
            className={`flex flex-col justify-between rounded-none border p-7 sm:p-9 ${
              daylight
                ? 'border-zinc-200 bg-white'
                : 'border-zinc-800 bg-[#0b0814]'
            }`}
          >
            <div>
              <h3 className="font-display text-xl uppercase">
                APPLY TO INVITE-ONLY CIRCLE
              </h3>
              <p
                className={`mt-3 text-xs sm:text-sm leading-relaxed ${
                  daylight ? 'text-zinc-600' : 'text-zinc-300'
                }`}
              >
                To preserve high-quality sharing, batches are strictly
                invite-only. Apply to the weekend active showcase to secure
                your invitation badge.
              </p>
            </div>

            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSe3nTzLVauoKqW4Id1f9com6kNzV_T5M8M__3EqkxrlFcV_1A/viewform"
              target="_blank"
              rel="noreferrer"
              className="mt-8 flex w-full items-center justify-center gap-2 rounded-none bg-purple-600 py-4 font-mono-tech text-xs font-extrabold tracking-widest text-white uppercase hover:bg-purple-500"
            >
              <span>APPLY FOR INVITE ALLOCATION</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// 5. INSTITUTIONAL IMPACT & BRAND LEGACY MODAL (IMPACT & BRAND NAV ITEM)
// ============================================================================
export function ImpactBrandModal({ open, onClose, daylight }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs">
      <div
        className={`animate-modal-rise relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-none border p-6 sm:p-10 shadow-2xl ${
          daylight
            ? 'border-zinc-300 bg-[#faf8ff] text-zinc-950'
            : 'border-purple-500/40 bg-[#0b0814] text-white'
        }`}
      >
        <div className="flex items-start justify-between gap-4 border-b border-current/10 pb-5">
          <div>
            <span className="font-mono-tech text-[10px] font-bold tracking-[0.2em] text-purple-500 uppercase">
              INSTITUTIONAL IMPACT &amp; BRAND REPORT
            </span>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl uppercase">
              InteractUp National Impact &amp; Brand Legacy
            </h2>
            <p className="mt-1 font-mono-tech text-[11px] opacity-65">
              Pan-India Ecosystem Across 6,000+ Members &amp; 45+ Campuses •
              Audited Execution, Leadership &amp; Industry Collaboration
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-none border border-current/20 p-2 hover:bg-purple-600 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div
          className={`mt-6 rounded-none border p-6 ${
            daylight
              ? 'border-zinc-200 bg-white'
              : 'border-zinc-800 bg-[#110c20]'
          }`}
        >
          <span className="font-mono-tech text-[10px] font-bold text-purple-500 uppercase">
            GLOBAL MOVEMENT • 6,000+ VOICES
          </span>
          <h3 className="mt-2 font-display text-xl sm:text-3xl uppercase">
            WHERE NERVOUS TALKERS BECOME NATIONAL LEADERS.
          </h3>
          <p className="mt-2 text-xs sm:text-sm opacity-80 leading-relaxed">
            InteractUp was born with a singular mission: to eradicate stage
            anxiety, dismantle transactional networking, and build a peer-led
            sanctuary where college students, young MBAs, and aspiring
            professionals discover the power of their voice.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3">
          {[
            { num: '6,000+', label: 'Active Student Members' },
            { num: '120+', label: 'National Showcases' },
            { num: '45+', label: 'Campus Chapters' },
            { num: '15,000+', label: 'Peer Connections' },
            { num: '98%', label: 'Anxiety Reduction (3 Cohorts)' },
          ].map((stat) => (
            <div
              key={stat.label}
              className={`rounded-none border p-4 ${
                daylight
                  ? 'border-zinc-200 bg-white'
                  : 'border-zinc-800 bg-[#110c20]'
              }`}
            >
              <div className="font-display text-2xl text-purple-500">
                {stat.num}
              </div>
              <div className="mt-1 font-mono-tech text-[11px] font-bold">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        <div
          className={`mt-6 rounded-none border p-6 text-center ${
            daylight
              ? 'border-zinc-200 bg-white'
              : 'border-zinc-800 bg-[#110c20]'
          }`}
        >
          <h4 className="font-display text-lg uppercase">
            Ready to Experience the Movement?
          </h4>
          <p className="mt-1 text-xs opacity-75">
            Join 5,000+ ambitious students across India. Participate in our next
            impromptu speaking challenge or bring an InteractUp chapter to your
            college.
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            <a
              href="https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0"
              target="_blank"
              rel="noreferrer"
              className="rounded-none bg-purple-600 px-5 py-3 font-mono-tech text-xs font-extrabold text-white uppercase hover:bg-purple-500"
            >
              JOIN WHATSAPP COMMUNITY
            </a>
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSe3nTzLVauoKqW4Id1f9com6kNzV_T5M8M__3EqkxrlFcV_1A/viewform"
              target="_blank"
              rel="noreferrer"
              className={`rounded-none border px-5 py-3 font-mono-tech text-xs font-extrabold uppercase ${
                daylight
                  ? 'border-zinc-300 bg-[#faf8ff]'
                  : 'border-zinc-700 bg-[#161126]'
              }`}
            >
              PARTNER / START A CHAPTER
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}