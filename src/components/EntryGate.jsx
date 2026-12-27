import React, { useEffect, useState } from 'react';

const BARS = [
  { delay: '0s' },
  { delay: '0.16s' },
  { delay: '0.32s' },
  { delay: '0.48s' },
];

export default function EntryGate({ onEnter }) {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setExiting(true);
      setTimeout(onEnter, 450);
    }, 2400);

    return () => clearTimeout(timer);
  }, [onEnter]);

  const handleSkip = () => {
    if (exiting) return;
    setExiting(true);
    setTimeout(onEnter, 350);
  };

  return (
    <div
      onClick={handleSkip}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#faf8ff] cursor-pointer transition-opacity duration-500 ${
        exiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Centered Soft Purple Radial Aura on White */}
      <div
        className="pointer-events-none absolute h-72 w-72 rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(147,51,234,0.22) 0%, rgba(168,85,247,0.08) 55%, transparent 75%)',
        }}
      />

      {/* 4-Bar Staggered Purple Equalizer */}
      <div className="relative z-10 flex h-20 items-center justify-center gap-2.5">
        {BARS.map((bar, index) => (
          <span
            key={index}
            style={{
              animationDelay: bar.delay,
              boxShadow:
                '0 6px 20px rgba(147, 51, 234, 0.35), 0 0 12px rgba(168, 85, 247, 0.25)',
            }}
            className="w-[18px] h-[18px] rounded-[6px] bg-gradient-to-b from-[#a855f7] via-[#7e22ce] to-[#581c87] animate-eq-bar"
          />
        ))}
      </div>
    </div>
  );
}