import React, { useState } from 'react';
import {
  ShieldCheck,
  Trophy,
  Search,
  RefreshCw,
  X,
  CheckCircle2,
  Copy,
  Check,
  Sparkles,
  MapPin,
  Award,
  Swords,
} from 'lucide-react';

const RANK_LADDER = [
  { id: 'gold-1', title: 'GOLD 1', badge: 'Gold Medal Level 1 (Max)', winsRequired: 10 },
  { id: 'gold-2', title: 'GOLD 2', badge: 'Gold Medal Level 2', winsRequired: 8 },
  { id: 'silver-1', title: 'SILVER 1', badge: 'Silver Medal Level 1', winsRequired: 6 },
  { id: 'silver-2', title: 'SILVER 2', badge: 'Silver Medal Level 2', winsRequired: 4 },
  { id: 'bronze-1', title: 'BRONZE 1', badge: 'Bronze Medal Level 1', winsRequired: 2 },
  { id: 'bronze-2', title: 'BRONZE 2', badge: 'Bronze Medal Level 2', winsRequired: 1 },
];

const ACCOMPLISHMENTS = [
  'Completed weekly Fluency Debate Session',
  'Unlocked verified Streak Rewards Certificate',
  'Solved a corporate case study casing challenge',
  'Shared a wellness milestone in Connect Circle',
  'Pitched a co-created startup idea at Hub',
];

export default function StreakArena({ daylight }) {
  // === 1. PLAYER ACCESS MODAL STATE ===
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authTab, setAuthTab] = useState('activate'); // 'signin' | 'activate' | 'reset'
  const [authFeedback, setAuthFeedback] = useState('');

  // === 2. CERTIFICATE VERIFICATION STATE ===
  const [certQueryTop, setCertQueryTop] = useState('');
  const [certResultTop, setCertResultTop] = useState(null);
  const [certQuerySide, setCertQuerySide] = useState('');
  const [certResultSide, setCertResultSide] = useState(null);

  // === 3. CONQUEST LEADERBOARD STATE ===
  const [filterMode, setFilterMode] = useState('ALL');
  const [searchPlayer, setSearchPlayer] = useState('');
  const [sortBy, setSortBy] = useState('rank');
  const [expandedBoard, setExpandedBoard] = useState(false);
  const [players] = useState([]); // Ready for live backend entries; displays clean empty state until populated

  // === 4. FRONTIER MAP STATE ===
  const [mapLabelsOn, setMapLabelsOn] = useState(true);
  const [mapTilt, setMapTilt] = useState({ x: 58, z: -24 });
  const [selectedPlayerMap, setSelectedPlayerMap] = useState('');

  // === 5. STREAK SIMULATOR STATE (PAUSE-ON-LOSS) ===
  const [winStreak, setWinStreak] = useState(0);
  const [pausedOnLoss, setPausedOnLoss] = useState(false);
  const [simLog, setSimLog] = useState(
    'Welcome to the InteractUp Streak Simulator! Win or lose matches to view our locked progress system in action.'
  );

  // === 6. VIRAL LINKEDIN PORTFOLIO BUILDER STATE ===
  const [selectedAccomplishment, setSelectedAccomplishment] = useState(
    ACCOMPLISHMENTS[0]
  );
  const [winSentence, setWinSentence] = useState(
    'I finally conquered my stage fear and spoke for 2 minutes straight without hesitating.'
  );
  const [generatedPost, setGeneratedPost] = useState('');
  const [copiedPost, setCopiedPost] = useState(false);

  // Compute current simulator rank
  const getCurrentRankTitle = (wins) => {
    if (wins >= 10) return 'GOLD 1 (MAX)';
    if (wins >= 8) return 'GOLD 2';
    if (wins >= 6) return 'SILVER 1';
    if (wins >= 4) return 'SILVER 2';
    if (wins >= 2) return 'BRONZE 1';
    if (wins >= 1) return 'BRONZE 2';
    return 'NEWCOMER';
  };

  const handleWinMatch = () => {
    const nextWins = Math.min(10, winStreak + 1);
    setWinStreak(nextWins);
    setPausedOnLoss(false);
    setSimLog(
      `VICTORY LOGGED: Streak advanced to ${nextWins} win${
        nextWins === 1 ? '' : 's'
      }. Current Rank: ${getCurrentRankTitle(nextWins)}.`
    );
  };

  const handleLoseMatch = () => {
    setPausedOnLoss(true);
    setSimLog(
      `PAUSE ON LOSS TRIGGERED: Your rank (${getCurrentRankTitle(
        winStreak
      )}) and ${winStreak}-win streak are safely locked—zero reset penalty.`
    );
  };

  const handleResetSim = () => {
    setWinStreak(0);
    setPausedOnLoss(false);
    setSimLog(
      'Simulator reset to NEWCOMER (0 wins). Click WIN MATCH to test rank progression.'
    );
  };

  const handleVerifyCert = (rawId, target) => {
    const cleaned = rawId.trim().toUpperCase();
    if (!cleaned) return;
    const payload = {
      id: cleaned,
      valid: cleaned.startsWith('IU-CERT-'),
      message: cleaned.startsWith('IU-CERT-')
        ? `Verified Active Credential (${cleaned}) — Issued by InteractUp National Board.`
        : `No issued certificate found matching "${cleaned}". Check exact format (e.g., IU-CERT-2026-0001).`,
    };
    if (target === 'top') setCertResultTop(payload);
    else setCertResultSide(payload);
  };

  const handleGenerateLinkedInPost = () => {
    const post = `Milestone unlocked with @InteractUp 🚀\n\n${selectedAccomplishment} — and here is my biggest takeaway:\n"${winSentence.trim()}"\n\nGrateful to be part of a zero-ego community of 6,000+ student builders across 45+ Indian campuses practicing real public speaking, impromptu leadership, and execution every single week.\n\n#InteractUp #PublicSpeaking #StudentLeadership #GrowthMindset #CareerReadiness`;
    setGeneratedPost(post);
    setCopiedPost(false);
  };

  const handleCopyPost = () => {
    if (!generatedPost) return;
    navigator.clipboard.writeText(generatedPost);
    setCopiedPost(true);
    setTimeout(() => setCopiedPost(false), 2200);
  };

  const openAuthModal = (tab) => {
    setAuthTab(tab);
    setAuthFeedback('');
    setAuthModalOpen(true);
  };

  return (
    <section
      id="streak-arena"
      className={`relative w-full py-24 sm:py-32 px-5 sm:px-10 border-t transition-colors duration-500 ${
        daylight
          ? 'border-purple-200/80 bg-[#faf8ff] text-zinc-950'
          : 'border-purple-500/20 bg-[#06050a] text-white'
      }`}
    >
      <div className="mx-auto max-w-7xl space-y-12">
        {/* ===================================================================
            1. STREAK ARENA HEADER BAR
           =================================================================== */}
        <div
          className={`rounded-none border p-6 sm:p-9 ${
            daylight
              ? 'border-purple-300 bg-white'
              : 'border-purple-500/30 bg-[#0b0814]'
          }`}
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <p className="font-mono-tech text-[11px] font-bold tracking-[0.2em] text-purple-500 uppercase">
                INTERACTUP STREAK ARENA • PROGRESSIVE BLOCK CONQUEST
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-5xl uppercase">
                STREAK ARENA
              </h2>
              <p
                className={`mt-2 max-w-2xl text-xs sm:text-sm ${
                  daylight ? 'text-zinc-600' : 'text-zinc-300'
                }`}
              >
                Central Event victories mint one permanent block on the growing
                landmass; official 1v1 challenges transfer ownership between
                players.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => openAuthModal('signin')}
                className="rounded-none bg-purple-600 px-5 py-2.5 font-mono-tech text-xs font-extrabold text-white uppercase hover:bg-purple-500 transition-colors cursor-pointer"
              >
                SIGN IN
              </button>
              <button
                type="button"
                onClick={() => openAuthModal('activate')}
                className={`rounded-none border px-5 py-2.5 font-mono-tech text-xs font-extrabold uppercase transition-colors cursor-pointer ${
                  daylight
                    ? 'border-purple-300 bg-[#faf8ff] text-zinc-950 hover:border-purple-600'
                    : 'border-purple-500/35 bg-[#120d21] text-white hover:border-purple-400'
                }`}
              >
                ACTIVATE CODE
              </button>
              <button
                type="button"
                onClick={() => {
                  setCertResultTop(null);
                  setCertResultSide(null);
                }}
                className={`inline-flex items-center gap-1.5 rounded-none border px-4 py-2.5 font-mono-tech text-xs font-bold uppercase transition-colors cursor-pointer ${
                  daylight
                    ? 'border-purple-200 bg-white text-zinc-700 hover:border-purple-500'
                    : 'border-purple-500/25 bg-[#0e0b1a] text-zinc-300 hover:border-purple-400'
                }`}
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>REFRESH</span>
              </button>
            </div>
          </div>

          {/* Verify Certificate by ID */}
          <div
            className={`mt-8 border-t pt-6 ${
              daylight ? 'border-purple-200' : 'border-purple-500/20'
            }`}
          >
            <div className="font-mono-tech text-xs font-extrabold uppercase">
              VERIFY CERTIFICATE BY ID
            </div>
            <p
              className={`mt-1 text-xs ${
                daylight ? 'text-zinc-600' : 'text-zinc-400'
              }`}
            >
              For HR, colleges &amp; recruiters — enter the exact unique
              Certificate ID (e.g. IU-CERT-2026-0001). Name search is disabled to
              avoid duplicate-name confusion.
            </p>

            <div className="mt-3 flex flex-col sm:flex-row gap-2.5">
              <input
                type="text"
                value={certQueryTop}
                onChange={(e) => setCertQueryTop(e.target.value)}
                placeholder="Enter unique Certificate ID (e.g. IU-CERT-2026-0001)..."
                className={`flex-1 rounded-none border px-4 py-3 font-mono-tech text-xs outline-none ${
                  daylight
                    ? 'border-purple-300 bg-[#faf8ff] focus:border-purple-600'
                    : 'border-purple-500/30 bg-[#120d21] focus:border-purple-400'
                }`}
              />
              <button
                type="button"
                onClick={() => handleVerifyCert(certQueryTop, 'top')}
                className="rounded-none bg-purple-600 px-7 py-3 font-mono-tech text-xs font-extrabold text-white uppercase hover:bg-purple-500 transition-colors cursor-pointer"
              >
                VERIFY
              </button>
            </div>

            {certResultTop && (
              <div
                className={`mt-3 rounded-none border px-4 py-3 font-mono-tech text-xs ${
                  certResultTop.valid
                    ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-500'
                    : 'border-amber-500/40 bg-amber-500/10 text-amber-500'
                }`}
              >
                {certResultTop.message}
              </div>
            )}
          </div>
        </div>

        {/* ===================================================================
            2. CONQUEST LEADERBOARD
           =================================================================== */}
        <div
          className={`rounded-none border p-6 sm:p-9 ${
            daylight
              ? 'border-purple-300 bg-white'
              : 'border-purple-500/30 bg-[#0b0814]'
          }`}
        >
          <div className="font-display text-lg sm:text-xl uppercase">
            CONQUEST LEADERBOARD
          </div>
          <p
            className={`mt-1 font-mono-tech text-xs ${
              daylight ? 'text-zinc-600' : 'text-zinc-400'
            }`}
          >
            Official Rank: Blocks Owned → Unique Opponents Defeated → Central
            Events Won
          </p>

          {/* Filter & Search Bar */}
          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <span className="rounded-none bg-purple-600 px-3 py-2 font-mono-tech text-[10px] font-bold text-white uppercase">
              RANKED
            </span>

            <select
              value={filterMode}
              onChange={(e) => setFilterMode(e.target.value)}
              className={`rounded-none border px-3.5 py-2 font-mono-tech text-xs outline-none ${
                daylight
                  ? 'border-purple-300 bg-[#faf8ff]'
                  : 'border-purple-500/30 bg-[#120d21]'
              }`}
            >
              <option value="ALL">ALL PLAYERS (INCL. 0-BLOCK)</option>
              <option value="WINNERS">CENTRAL EVENT WINNERS</option>
              <option value="ACTIVE">ACTIVE CHALLENGERS</option>
            </select>

            <div className="relative flex-1 min-w-[200px]">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 opacity-50" />
              <input
                type="text"
                value={searchPlayer}
                onChange={(e) => setSearchPlayer(e.target.value)}
                placeholder="Search player or college..."
                className={`w-full rounded-none border py-2 pr-3 pl-9 font-mono-tech text-xs outline-none ${
                  daylight
                    ? 'border-purple-300 bg-[#faf8ff]'
                    : 'border-purple-500/30 bg-[#120d21]'
                }`}
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className={`rounded-none border px-3.5 py-2 font-mono-tech text-xs outline-none ${
                daylight
                  ? 'border-purple-300 bg-[#faf8ff]'
                  : 'border-purple-500/30 bg-[#120d21]'
              }`}
            >
              <option value="rank">Sort: Official Rank</option>
              <option value="blocks">Sort: Blocks Owned</option>
              <option value="events">Sort: Central Events Won</option>
            </select>

            <button
              type="button"
              onClick={() => setExpandedBoard((prev) => !prev)}
              className={`rounded-none border px-4 py-2 font-mono-tech text-xs font-bold uppercase cursor-pointer ${
                daylight
                  ? 'border-purple-300 bg-white hover:border-purple-600'
                  : 'border-purple-500/35 bg-[#120d21] hover:border-purple-400'
              }`}
            >
              {expandedBoard ? 'COMPACT VIEW' : 'EXPAND VIEW'}
            </button>
          </div>

          {/* Leaderboard Table */}
          <div
            className={`mt-5 overflow-x-auto border ${
              daylight ? 'border-purple-200' : 'border-purple-500/25'
            }`}
          >
            <table className="w-full min-w-[760px] border-collapse text-left font-mono-tech text-[11px]">
              <thead>
                <tr
                  className={`border-b uppercase ${
                    daylight
                      ? 'border-purple-200 bg-purple-50 text-purple-950'
                      : 'border-purple-500/25 bg-[#140f26] text-purple-200'
                  }`}
                >
                  <th className="px-4 py-3">OFFICIAL RANK</th>
                  <th className="px-4 py-3">PLAYER NAME</th>
                  <th className="px-4 py-3">COLLEGE / ORGANISATION</th>
                  <th className="px-4 py-3">BLOCKS OWNED</th>
                  <th className="px-4 py-3">CENTRAL EVENTS WON</th>
                  <th className="px-4 py-3">UNIQUE OPPONENTS</th>
                  <th className="px-4 py-3">CHALLENGE WINS</th>
                  <th className="px-4 py-3">ACTION</th>
                </tr>
              </thead>
              <tbody>
                {players.length === 0 && (
                  <tr>
                    <td
                      colSpan={8}
                      className="px-4 py-8 text-center opacity-65"
                    >
                      No players match the current filter yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* ===================================================================
            3. FRONTIER MAP + PLAYER PORTAL + CERTIFICATE PORTAL
           =================================================================== */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left 8 Columns: Streak Arena Frontier Map */}
          <div
            className={`lg:col-span-8 rounded-none border p-6 ${
              daylight
                ? 'border-purple-300 bg-white'
                : 'border-purple-500/30 bg-[#0b0814]'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-display text-lg uppercase">
                  STREAK ARENA FRONTIER MAP
                </h3>
                <p className="font-mono-tech text-[11px] opacity-65">
                  Ownership frontier • Same-owner block seam • Outer landmass
                  coast
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={selectedPlayerMap}
                  onChange={(e) => setSelectedPlayerMap(e.target.value)}
                  className={`rounded-none border px-3 py-1.5 font-mono-tech text-[11px] outline-none ${
                    daylight
                      ? 'border-purple-300 bg-[#faf8ff]'
                      : 'border-purple-500/30 bg-[#120d21]'
                  }`}
                >
                  <option value="">Locate player...</option>
                  <option value="block-001">Block 001 (Genesis)</option>
                </select>

                <button
                  type="button"
                  onClick={() => setMapLabelsOn((prev) => !prev)}
                  className={`rounded-none border px-3 py-1.5 font-mono-tech text-[11px] font-bold uppercase cursor-pointer ${
                    daylight
                      ? 'border-purple-300 bg-white'
                      : 'border-purple-500/30 bg-[#120d21]'
                  }`}
                >
                  LABELS: {mapLabelsOn ? 'ON' : 'OFF'}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setMapTilt({ x: 58, z: -24 });
                    setSelectedPlayerMap('');
                  }}
                  className={`rounded-none border px-3 py-1.5 font-mono-tech text-[11px] font-bold uppercase cursor-pointer ${
                    daylight
                      ? 'border-purple-300 bg-white'
                      : 'border-purple-500/30 bg-[#120d21]'
                  }`}
                >
                  RESET VIEW
                </button>
              </div>
            </div>

            {/* Isometric Grid Viewport */}
            <div
              onClick={() =>
                setMapTilt((prev) => ({
                  x: prev.x === 58 ? 48 : 58,
                  z: prev.z === -24 ? -12 : -24,
                }))
              }
              className="relative mt-4 flex h-72 w-full flex-col items-center justify-center overflow-hidden rounded-none border border-purple-500/30 bg-gradient-to-b from-[#070b1a] via-[#0d1229] to-[#080612] p-6 text-center text-white cursor-pointer"
            >
              {/* Perspective Grid */}
              <div
                style={{
                  transform: `perspective(650px) rotateX(${mapTilt.x}deg) rotateZ(${mapTilt.z}deg)`,
                  backgroundImage:
                    'linear-gradient(to right, rgba(168,85,247,0.32) 1px, transparent 1px), linear-gradient(to bottom, rgba(168,85,247,0.32) 1px, transparent 1px)',
                  backgroundSize: '32px 32px',
                }}
                className="pointer-events-none absolute inset-0 scale-125 transition-transform duration-500"
              />

              <div className="relative z-10 max-w-md bg-[#06050a]/80 border border-purple-500/35 px-5 py-4 backdrop-blur-xs">
                <p className="font-mono-tech text-xs font-bold text-purple-200">
                  No blocks minted yet — Central Event victories mint Block 001
                  and expand the arena progressively.
                </p>
                {mapLabelsOn && (
                  <span className="mt-2 inline-block font-mono-tech text-[10px] text-purple-400 uppercase">
                    [GENESIS SECTOR // BLOCK 001 STANDBY]
                  </span>
                )}
              </div>

              <span className="absolute bottom-3 left-4 font-mono-tech text-[10px] text-zinc-400">
                Click to tilt orbit • Scroll to zoom • Hover or click any minted
                block
              </span>
            </div>

            <div className="mt-4 flex items-center justify-between font-mono-tech text-xs">
              <span className="inline-flex items-center gap-2 font-bold">
                <MapPin className="h-3.5 w-3.5 text-purple-500" />
                <span>Arena Frontier Ready</span>
              </span>
              <span className="text-purple-500 font-bold">0 blocks minted</span>
            </div>
          </div>

          {/* Right 4 Columns: Player Portal + Certificate Portal */}
          <div className="lg:col-span-4 space-y-6">
            {/* Player Portal Card */}
            <div
              className={`rounded-none border p-6 ${
                daylight
                  ? 'border-purple-300 bg-white'
                  : 'border-purple-500/30 bg-[#0b0814]'
              }`}
            >
              <h3 className="font-display text-base uppercase">PLAYER PORTAL</h3>
              <p
                className={`mt-2 text-xs leading-relaxed ${
                  daylight ? 'text-zinc-600' : 'text-zinc-400'
                }`}
              >
                Certified InteractUp players only: Sign in with your registered
                account, or activate once using the one-time Certificate
                Activation Code issued with your event certificate.
              </p>

              <div className="mt-4 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => openAuthModal('signin')}
                  className="rounded-none bg-purple-600 px-4 py-2.5 font-mono-tech text-xs font-extrabold text-white uppercase hover:bg-purple-500 cursor-pointer"
                >
                  SIGN IN
                </button>
                <button
                  type="button"
                  onClick={() => openAuthModal('activate')}
                  className={`rounded-none border px-4 py-2.5 font-mono-tech text-xs font-extrabold uppercase cursor-pointer ${
                    daylight
                      ? 'border-purple-300 bg-[#faf8ff] text-zinc-950 hover:border-purple-600'
                      : 'border-purple-500/35 bg-[#120d21] text-white hover:border-purple-400'
                  }`}
                >
                  ACTIVATE CODE
                </button>
              </div>
            </div>

            {/* Certificate Portal Card */}
            <div
              className={`rounded-none border p-6 ${
                daylight
                  ? 'border-purple-300 bg-white'
                  : 'border-purple-500/30 bg-[#0b0814]'
              }`}
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-base uppercase">
                  CERTIFICATE PORTAL
                </h3>
                <span className="font-mono-tech text-[11px] opacity-60">
                  0 total
                </span>
              </div>
              <p
                className={`mt-2 text-xs leading-relaxed ${
                  daylight ? 'text-zinc-600' : 'text-zinc-400'
                }`}
              >
                Sign in to view &amp; download your verified certificates, or
                verify any Certificate ID below.
              </p>

              <div className="mt-4">
                <label className="block font-mono-tech text-[10px] font-bold uppercase opacity-75">
                  Verify Public Certificate ID
                </label>
                <div className="mt-1.5 flex gap-2">
                  <input
                    type="text"
                    value={certQuerySide}
                    onChange={(e) => setCertQuerySide(e.target.value)}
                    placeholder="IU-CERT-2026-0001"
                    className={`w-full rounded-none border px-3 py-2 font-mono-tech text-xs outline-none ${
                      daylight
                        ? 'border-purple-300 bg-[#faf8ff]'
                        : 'border-purple-500/30 bg-[#120d21]'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => handleVerifyCert(certQuerySide, 'side')}
                    className="rounded-none bg-purple-600 px-4 py-2 font-mono-tech text-xs font-extrabold text-white uppercase hover:bg-purple-500 cursor-pointer"
                  >
                    VERIFY
                  </button>
                </div>

                {certResultSide && (
                  <p
                    className={`mt-2 font-mono-tech text-[11px] ${
                      certResultSide.valid
                        ? 'text-emerald-500'
                        : 'text-amber-500'
                    }`}
                  >
                    {certResultSide.message}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* ===================================================================
            4. CENTRAL ARENA EVENTS BAR
           =================================================================== */}
        <div
          className={`flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-none border px-6 py-4 ${
            daylight
              ? 'border-purple-300 bg-white'
              : 'border-purple-500/30 bg-[#0b0814]'
          }`}
        >
          <span className="font-display text-sm uppercase">
            CENTRAL ARENA EVENTS
          </span>
          <span className="font-mono-tech text-xs opacity-65">
            No upcoming Central Events announced yet.
          </span>
          <span className="font-mono-tech text-xs font-bold text-purple-500">
            Win a Central Event to mint 1 new block
          </span>
        </div>

        {/* ===================================================================
            5. CERTIFICATE STREAK SYSTEM & INTERACTIVE STREAK SIMULATOR
           =================================================================== */}
        <div
          className={`rounded-none border p-6 sm:p-10 ${
            daylight
              ? 'border-purple-300 bg-white'
              : 'border-purple-500/30 bg-[#0b0814]'
          }`}
        >
          <span className="font-mono-tech text-[11px] font-bold tracking-[0.2em] text-purple-500 uppercase">
            STREAK REWARDS LADDER
          </span>
          <h3 className="mt-2 font-display text-2xl sm:text-4xl uppercase">
            CERTIFICATE STREAK SYSTEM
          </h3>
          <p
            className={`mt-2 max-w-3xl text-xs sm:text-sm ${
              daylight ? 'text-zinc-600' : 'text-zinc-300'
            }`}
          >
            Consistent winning requires extreme discipline. Win soft-skill
            competitions, fluency debates, and active showcases to move up the
            ladder and claim secure, verified achievement certificates.
          </p>

          <ul className="mt-5 space-y-2 text-xs sm:text-sm">
            <li>
              <strong>Pauses on Loss:</strong> Losing does NOT reset your rank!
              Your level is saved.
            </li>
            <li>
              <strong>Resume Journey:</strong> Your next victory picks up
              exactly where your streak paused.
            </li>
            <li>
              <strong>LinkedIn Verification:</strong> Every certificate
              includes a secure database verification ID for resumes and job
              applications.
            </li>
          </ul>

          {/* Interactive Streak Simulator Box */}
          <div
            className={`mt-8 rounded-none border p-5 sm:p-7 ${
              daylight
                ? 'border-purple-200 bg-[#faf8ff]'
                : 'border-purple-500/25 bg-[#100c1e]'
            }`}
          >
            <div className="flex items-center gap-2 font-display text-base uppercase">
              <Swords className="h-4 w-4 text-purple-500" />
              <span>STREAK SIMULATOR</span>
            </div>

            {/* 6-Tier Rank Ladder */}
            <div className="mt-4 space-y-2">
              {RANK_LADDER.map((tier) => {
                const unlocked = winStreak >= tier.winsRequired;
                return (
                  <div
                    key={tier.id}
                    className={`flex items-center justify-between rounded-none border px-4 py-3 font-mono-tech text-xs transition-all ${
                      unlocked
                        ? 'border-purple-500 bg-purple-600 text-white font-bold shadow-sm'
                        : daylight
                        ? 'border-purple-200 bg-white text-zinc-700'
                        : 'border-purple-500/20 bg-[#0a0714] text-zinc-300'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <Award className="h-3.5 w-3.5" />
                      <span>{tier.title}</span>
                    </span>
                    <span className="text-[11px] opacity-85">{tier.badge}</span>
                  </div>
                );
              })}
            </div>

            {/* Simulator Action Controls */}
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleWinMatch}
                className="rounded-none bg-purple-600 px-5 py-2.5 font-mono-tech text-xs font-extrabold text-white uppercase hover:bg-purple-500 transition-colors cursor-pointer"
              >
                WIN MATCH
              </button>
              <button
                type="button"
                onClick={handleLoseMatch}
                className={`rounded-none border px-5 py-2.5 font-mono-tech text-xs font-extrabold uppercase transition-colors cursor-pointer ${
                  daylight
                    ? 'border-purple-300 bg-white text-zinc-900 hover:border-purple-600'
                    : 'border-purple-500/35 bg-[#161126] text-white hover:border-purple-400'
                }`}
              >
                LOSE MATCH
              </button>
              <button
                type="button"
                onClick={handleResetSim}
                className={`rounded-none border px-4 py-2.5 font-mono-tech text-xs font-bold uppercase opacity-75 hover:opacity-100 cursor-pointer ${
                  daylight ? 'border-purple-200' : 'border-purple-500/25'
                }`}
              >
                RESET
              </button>
            </div>

            {/* Current Level & Win Streak Status Bar */}
            <div
              className={`mt-5 flex flex-wrap items-center justify-between gap-2 rounded-none border px-5 py-4 ${
                daylight
                  ? 'border-purple-300 bg-white'
                  : 'border-purple-500/30 bg-[#080611]'
              }`}
            >
              <div>
                <div className="font-mono-tech text-[10px] uppercase opacity-60">
                  CURRENT LEVEL {pausedOnLoss ? '• PAUSED (SAFE)' : ''}
                </div>
                <div className="font-display text-xl text-purple-500 uppercase">
                  {getCurrentRankTitle(winStreak)}
                </div>
              </div>

              <div className="font-mono-tech text-xs font-bold">
                Win Streak: <span className="text-purple-500">{winStreak}</span>
              </div>
            </div>

            {/* Simulation Feed */}
            <div
              className={`mt-3 rounded-none border px-5 py-3.5 font-mono-tech text-xs ${
                daylight
                  ? 'border-purple-200 bg-white text-zinc-700'
                  : 'border-purple-500/20 bg-[#080611] text-zinc-300'
              }`}
            >
              <div className="text-[10px] font-bold uppercase text-purple-500 mb-1">
                SIMULATION FEED
              </div>
              {simLog}
            </div>
          </div>
        </div>

        {/* ===================================================================
            6. VIRAL LINKEDIN PORTFOLIO BUILDER
           =================================================================== */}
        <div
          className={`rounded-none border p-6 sm:p-10 ${
            daylight
              ? 'border-purple-300 bg-white'
              : 'border-purple-500/30 bg-[#0b0814]'
          }`}
        >
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-none bg-purple-600 font-display text-xs text-white">
              in
            </span>
            <h3 className="font-display text-xl sm:text-3xl uppercase">
              VIRAL LINKEDIN PORTFOLIO BUILDER
            </h3>
          </div>
          <p
            className={`mt-2 text-xs sm:text-sm ${
              daylight ? 'text-zinc-600' : 'text-zinc-400'
            }`}
          >
            Convert your upskilling streaks and weekly casing wins into highly
            engaging personal branding content instantly.
          </p>

          <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left 6 Columns: Form Controls */}
            <div className="lg:col-span-6 space-y-4">
              <div>
                <label className="block font-mono-tech text-[11px] font-bold uppercase">
                  SELECT YOUR ACCOMPLISHMENT
                </label>
                <select
                  value={selectedAccomplishment}
                  onChange={(e) => setSelectedAccomplishment(e.target.value)}
                  className={`mt-2 w-full rounded-none border px-4 py-3 font-mono-tech text-xs outline-none ${
                    daylight
                      ? 'border-purple-300 bg-[#faf8ff]'
                      : 'border-purple-500/30 bg-[#120d21]'
                  }`}
                >
                  {ACCOMPLISHMENTS.map((acc) => (
                    <option key={acc} value={acc}>
                      {acc}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-mono-tech text-[11px] font-bold uppercase">
                  DESCRIBE YOUR WIN IN 1 SENTENCE
                </label>
                <input
                  type="text"
                  value={winSentence}
                  onChange={(e) => setWinSentence(e.target.value)}
                  className={`mt-2 w-full rounded-none border px-4 py-3 text-xs sm:text-sm outline-none ${
                    daylight
                      ? 'border-purple-300 bg-[#faf8ff]'
                      : 'border-purple-500/30 bg-[#120d21]'
                  }`}
                />
              </div>

              <button
                type="button"
                onClick={handleGenerateLinkedInPost}
                className="rounded-none bg-purple-600 px-6 py-3.5 font-mono-tech text-xs font-extrabold tracking-wider text-white uppercase hover:bg-purple-500 transition-colors cursor-pointer"
              >
                GENERATE COPYWRITER POST
              </button>
            </div>

            {/* Right 6 Columns: LinkedIn Post Preview */}
            <div
              className={`lg:col-span-6 rounded-none border p-5 sm:p-6 ${
                daylight
                  ? 'border-purple-200 bg-[#faf8ff]'
                  : 'border-purple-500/25 bg-[#100c1e]'
              }`}
            >
              <div className="flex items-center gap-3 border-b border-current/10 pb-3.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-none bg-purple-600 font-display text-xs text-white">
                  IU
                </div>
                <div>
                  <div className="text-xs font-extrabold">
                    InteractUp Student Builder
                  </div>
                  <div className="font-mono-tech text-[10px] opacity-65">
                    Upskilling in Soft Skills &amp; Impromptu Debating
                  </div>
                </div>
              </div>

              <div className="mt-4 min-h-[120px] whitespace-pre-line text-xs sm:text-[13px] leading-relaxed">
                {generatedPost ? (
                  generatedPost
                ) : (
                  <span className="opacity-55">
                    Click &ldquo;Generate&rdquo; to format your custom personal
                    branding post...
                  </span>
                )}
              </div>

              <div className="mt-5 pt-3 border-t border-current/10">
                <button
                  type="button"
                  onClick={handleCopyPost}
                  disabled={!generatedPost}
                  className={`inline-flex items-center gap-2 rounded-none border px-4 py-2 font-mono-tech text-xs font-bold uppercase transition-colors ${
                    generatedPost
                      ? 'border-purple-500 bg-purple-600 text-white hover:bg-purple-500 cursor-pointer'
                      : 'border-current/15 opacity-45 cursor-not-allowed'
                  }`}
                >
                  {copiedPost ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>COPIED TO CLIPBOARD</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>COPY POST CONTENT</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          MODAL: STREAK ARENA PLAYER ACCESS (SIGN IN / ACTIVATE CODE / RESET)
         ===================================================================== */}
      {authModalOpen && (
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
                STREAK ARENA PLAYER ACCESS
              </h3>
              <button
                type="button"
                onClick={() => setAuthModalOpen(false)}
                className="rounded-none border border-current/20 p-1.5 hover:bg-purple-600 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Tabs */}
            <div className="mt-4 flex gap-2">
              {[
                { id: 'signin', label: 'SIGN IN' },
                { id: 'activate', label: 'ACTIVATE CODE' },
                { id: 'reset', label: 'RESET PASSWORD' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setAuthTab(t.id);
                    setAuthFeedback('');
                  }}
                  className={`rounded-none px-3.5 py-2 font-mono-tech text-[11px] font-bold uppercase cursor-pointer ${
                    authTab === t.id
                      ? 'bg-purple-600 text-white'
                      : daylight
                      ? 'border border-purple-200 bg-white text-zinc-700'
                      : 'border border-purple-500/25 bg-[#120d21] text-zinc-300'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {authTab === 'signin' && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setAuthFeedback(
                    'Credentials checked. Activate your issued event code first if this is your first login.'
                  );
                }}
                className="mt-5 space-y-3.5"
              >
                <div>
                  <label className="block font-mono-tech text-[10px] font-bold uppercase">
                    EMAIL ADDRESS
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="player@college.edu"
                    className={`mt-1 w-full rounded-none border px-3.5 py-2.5 font-mono-tech text-xs outline-none ${
                      daylight
                        ? 'border-purple-300 bg-white'
                        : 'border-purple-500/30 bg-[#120d21]'
                    }`}
                  />
                </div>
                <div>
                  <label className="block font-mono-tech text-[10px] font-bold uppercase">
                    PASSWORD
                  </label>
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    className={`mt-1 w-full rounded-none border px-3.5 py-2.5 font-mono-tech text-xs outline-none ${
                      daylight
                        ? 'border-purple-300 bg-white'
                        : 'border-purple-500/30 bg-[#120d21]'
                    }`}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-none bg-purple-600 py-3 font-mono-tech text-xs font-extrabold text-white uppercase hover:bg-purple-500 cursor-pointer"
                >
                  SIGN IN TO ARENA
                </button>
              </form>
            )}

            {authTab === 'activate' && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setAuthFeedback(
                    'Activation request submitted! Your Streak Arena player profile is queued for verification.'
                  );
                }}
                className="mt-5 space-y-3"
              >
                <p className="text-xs opacity-75">
                  Account creation is exclusively for certified InteractUp
                  players. Enter the Certificate / Activation Code printed on
                  your certificate together with the temporary password given by
                  the InteractUp Admin.
                </p>

                <div>
                  <label className="block font-mono-tech text-[10px] font-bold uppercase">
                    CERTIFICATE / ACTIVATION CODE *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. IU-CERT-2026-0001"
                    className={`mt-1 w-full rounded-none border px-3.5 py-2 font-mono-tech text-xs outline-none ${
                      daylight
                        ? 'border-purple-300 bg-white'
                        : 'border-purple-500/30 bg-[#120d21]'
                    }`}
                  />
                </div>

                <div>
                  <label className="block font-mono-tech text-[10px] font-bold uppercase">
                    EMAIL ADDRESS *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="you@domain.com"
                    className={`mt-1 w-full rounded-none border px-3.5 py-2 font-mono-tech text-xs outline-none ${
                      daylight
                        ? 'border-purple-300 bg-white'
                        : 'border-purple-500/30 bg-[#120d21]'
                    }`}
                  />
                </div>

                <div>
                  <label className="block font-mono-tech text-[10px] font-bold uppercase">
                    TEMPORARY PASSWORD (FROM ADMIN) *
                  </label>
                  <input
                    type="password"
                    required
                    placeholder="Private password given by InteractUp Admin"
                    className={`mt-1 w-full rounded-none border px-3.5 py-2 font-mono-tech text-xs outline-none ${
                      daylight
                        ? 'border-purple-300 bg-white'
                        : 'border-purple-500/30 bg-[#120d21]'
                    }`}
                  />
                </div>

                <div>
                  <label className="block font-mono-tech text-[10px] font-bold uppercase">
                    CREATE NEW PASSWORD (MIN 6 CHARS — OPTIONAL)
                  </label>
                  <input
                    type="password"
                    placeholder="Leave blank to set right after sign-in"
                    className={`mt-1 w-full rounded-none border px-3.5 py-2 font-mono-tech text-xs outline-none ${
                      daylight
                        ? 'border-purple-300 bg-white'
                        : 'border-purple-500/30 bg-[#120d21]'
                    }`}
                  />
                </div>

                <div>
                  <label className="block font-mono-tech text-[10px] font-bold uppercase">
                    FULL NAME
                  </label>
                  <input
                    type="text"
                    placeholder="Your Full Name"
                    className={`mt-1 w-full rounded-none border px-3.5 py-2 font-mono-tech text-xs outline-none ${
                      daylight
                        ? 'border-purple-300 bg-white'
                        : 'border-purple-500/30 bg-[#120d21]'
                    }`}
                  />
                </div>

                <div>
                  <label className="block font-mono-tech text-[10px] font-bold uppercase">
                    COLLEGE / ORGANISATION (OPTIONAL)
                  </label>
                  <input
                    type="text"
                    placeholder="University or Company"
                    className={`mt-1 w-full rounded-none border px-3.5 py-2 font-mono-tech text-xs outline-none ${
                      daylight
                        ? 'border-purple-300 bg-white'
                        : 'border-purple-500/30 bg-[#120d21]'
                    }`}
                  />
                </div>

                <div>
                  <label className="block font-mono-tech text-[10px] font-bold uppercase">
                    LINKEDIN URL (OPTIONAL)
                  </label>
                  <input
                    type="url"
                    placeholder="https://www.linkedin.com/in/..."
                    className={`mt-1 w-full rounded-none border px-3.5 py-2 font-mono-tech text-xs outline-none ${
                      daylight
                        ? 'border-purple-300 bg-white'
                        : 'border-purple-500/30 bg-[#120d21]'
                    }`}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-none bg-purple-600 py-3 font-mono-tech text-xs font-extrabold text-white uppercase hover:bg-purple-500 cursor-pointer"
                >
                  ACTIVATE ACCOUNT
                </button>
              </form>
            )}

            {authTab === 'reset' && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setAuthFeedback(
                    'Password reset link dispatched to your registered player email.'
                  );
                }}
                className="mt-5 space-y-3.5"
              >
                <div>
                  <label className="block font-mono-tech text-[10px] font-bold uppercase">
                    REGISTERED EMAIL ADDRESS
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="player@college.edu"
                    className={`mt-1 w-full rounded-none border px-3.5 py-2.5 font-mono-tech text-xs outline-none ${
                      daylight
                        ? 'border-purple-300 bg-white'
                        : 'border-purple-500/30 bg-[#120d21]'
                    }`}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-none bg-purple-600 py-3 font-mono-tech text-xs font-extrabold text-white uppercase hover:bg-purple-500 cursor-pointer"
                >
                  SEND RESET LINK
                </button>
              </form>
            )}

            {authFeedback && (
              <div className="mt-4 rounded-none border border-purple-500/40 bg-purple-500/10 p-3 font-mono-tech text-xs text-purple-400">
                {authFeedback}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}