import React, { useState } from 'react';
import { Heart, Sparkles, Award, PartyPopper, Check, RefreshCw, Mail } from 'lucide-react';
import { sendNotificationToSamar, SAMAR_EMAIL } from '../utils/notification';
import confetti from 'canvas-confetti';

interface ForgivenessMeterProps {
  partnerName: string;
}

export const ForgivenessMeter: React.FC<ForgivenessMeterProps> = ({ partnerName }) => {
  const [forgivenessScore, setForgivenessScore] = useState<number>(100);
  const [hasForgiven, setHasForgiven] = useState<boolean>(false);
  const [refusalCount, setRefusalCount] = useState<number>(0);
  const [refusalPosition, setRefusalPosition] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const wittyRefusalMessages = [
    "Nope, still thinking 😜",
    "Are you sure? Look at our 11 cute photos! 📸",
    "Wait, did you see the free massage coupon?! 💆‍♂️",
    "Remember the lipstick mark on your palm?! 💋",
    "Error 404: Staying mad at Samar is not permitted! 🚫",
    "Look at these puppy dog eyes: 🥺🥺🥺",
    "I promise to buy you dessert today! 🍰",
    "Okay, now the button is literally escaping! 🏃‍♂️💨"
  ];

  const handleForgive = () => {
    setHasForgiven(true);
    setForgivenessScore(100);

    // Send email notification to Samar
    sendNotificationToSamar({
      type: 'forgiveness_treaty',
      senderName: partnerName,
      subject: `🎉 [Peace Treaty Sealed!] ${partnerName} has forgiven you 100%!`,
      message: `${partnerName} just clicked "YES, I Forgive You 100%!" on your website.\n\nThe official Peace Certificate has been generated. Zero grudges, unlimited love ahead! 💖`,
      details: `Forgiveness score: 100%. Treaty signed on August 24.`,
      moodEmoji: '🥰'
    });

    // Huge celebration confetti
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.7 },
        colors: ['#f43f5e', '#ec4899', '#fb7185', '#ffe4e6']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.7 },
        colors: ['#f43f5e', '#ec4899', '#fb7185', '#ffe4e6']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  };

  const handleRefusalHover = () => {
    // Playfully dodge the button
    const randomX = (Math.random() - 0.5) * 160;
    const randomY = (Math.random() - 0.5) * 80;
    setRefusalPosition({ x: randomX, y: randomY });
    setRefusalCount((prev) => prev + 1);
  };

  const getMoodLabel = (score: number) => {
    if (score >= 90) return { label: '1000% Forgiven & In Love ❤️', emoji: '🥰' };
    if (score >= 70) return { label: 'Almost completely melted 🥺', emoji: '💕' };
    if (score >= 40) return { label: 'Thinking about it... ☕', emoji: '🤔' };
    return { label: 'Slightly grumpy but cute 😤', emoji: '🧐' };
  };

  const currentMood = getMoodLabel(forgivenessScore);

  return (
    <section id="forgive-meter" className="py-12 px-4 max-w-4xl mx-auto">
      <div className="bg-white border-2 border-[#FFD1DC] rounded-[36px] sm:rounded-[40px] p-6 sm:p-10 shadow-lg relative overflow-hidden">
        {/* Decorative corner florals & blobs */}
        <div className="absolute -top-6 -right-6 w-28 h-28 bg-[#FFD93D] rounded-full opacity-20 pointer-events-none"></div>
        <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-[#BDE0FE] rounded-full opacity-25 pointer-events-none"></div>

        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-8 relative z-10">
          <div className="inline-flex items-center space-x-2 bg-white text-[#FF6B8B] border-2 border-[#FFD1DC] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-2 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#FFD93D] fill-[#FFD93D]" />
            <span>The Peace Treaty</span>
          </div>
          <h2 className="font-serif-title text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#333]">
            Will You Forgive Samar?
          </h2>
          <p className="text-[#666] text-sm mt-1 font-normal">
            Adjust the gauge or seal our peace treaty below!
          </p>
        </div>

        {/* Dynamic Gauge / Slider */}
        <div className="max-w-md mx-auto mb-8 bg-[#FFF0F3] p-6 rounded-[28px] border-2 border-[#FFD1DC] shadow-xs relative z-10">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-bold text-[#666] uppercase tracking-wider">
              Forgiveness Level:
            </span>
            <span className="text-xs font-bold text-[#FF6B8B] font-mono bg-white px-2.5 py-0.5 rounded-full border border-[#FFD1DC]">
              {forgivenessScore}%
            </span>
          </div>

          {/* Slider input */}
          <input
            type="range"
            min="0"
            max="100"
            value={forgivenessScore}
            onChange={(e) => setForgivenessScore(Number(e.target.value))}
            className="w-full h-2.5 bg-white border border-[#FFD1DC] rounded-lg appearance-none cursor-pointer accent-[#FF6B8B]"
          />

          <div className="mt-3 text-center flex items-center justify-center space-x-2 bg-white py-2.5 rounded-2xl border border-[#FFD1DC]">
            <span className="text-xl">{currentMood.emoji}</span>
            <span className="text-xs font-bold text-[#333]">
              {currentMood.label}
            </span>
          </div>
        </div>

        {/* Forgiveness Decision Buttons */}
        {!hasForgiven ? (
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative min-h-[100px] z-10">
            {/* Yes button */}
            <button
              onClick={handleForgive}
              className="w-full sm:w-auto px-8 py-3.5 bg-[#FF6B8B] hover:bg-[#ff5277] text-white font-bold rounded-full shadow-lg shadow-[#FF6B8B]/30 text-sm sm:text-base flex items-center justify-center space-x-2 transition-all transform hover:scale-105 active:scale-95 cursor-pointer"
            >
              <Heart className="w-5 h-5 fill-white text-white animate-pulse" />
              <span>YES, I Forgive You 100% ♥</span>
            </button>

            {/* Playful dodging button */}
            <button
              onMouseEnter={handleRefusalHover}
              onClick={handleRefusalHover}
              style={{
                transform: `translate(${refusalPosition.x}px, ${refusalPosition.y}px)`,
                transition: 'transform 0.2s ease-out'
              }}
              className="w-full sm:w-auto px-5 py-3 bg-white hover:bg-[#FFF0F3] text-[#666] hover:text-[#FF6B8B] text-xs sm:text-sm font-bold rounded-full border-2 border-[#FFD1DC] shadow-xs transition-colors"
            >
              {wittyRefusalMessages[refusalCount % wittyRefusalMessages.length]}
            </button>
          </div>
        ) : (
          /* Celebratory Certificate */
          <div className="bg-white border-2 border-[#FFD1DC] rounded-[32px] p-6 sm:p-8 text-center max-w-lg mx-auto shadow-lg animate-fade-in relative z-10">
            <div className="w-12 h-12 rounded-full bg-[#E8F8F5] text-emerald-600 border border-[#A7F3D0] flex items-center justify-center mx-auto mb-3 shadow-xs">
              <PartyPopper className="w-6 h-6" />
            </div>

            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-emerald-800 bg-[#E8F8F5] px-3.5 py-1 rounded-full border border-[#A7F3D0]">
              Official Peace Certificate
            </span>

            <h3 className="font-serif-title text-xl sm:text-2xl font-bold text-[#333] mt-3">
              Forgiveness Officially Granted! 🎉
            </h3>

            <p className="text-[#666] text-xs sm:text-sm mt-2 leading-relaxed font-normal">
              This certifies that <strong>{partnerName}</strong> and <strong>Samar 🦋</strong> are officially back to 100% love, zero grudges, and unlimited happy memories ahead.
            </p>

            <div className="mt-4 pt-4 border-t-2 border-[#FFD1DC]/60 flex items-center justify-between text-xs text-[#888]">
              <span>Date: August 24</span>
              <span className="font-handwriting text-2xl text-[#FF6B8B] font-bold">
                Samar &amp; {partnerName}
              </span>
            </div>

            <div className="mt-3 py-1.5 px-3 bg-[#FFF0F3] rounded-full border border-[#FFD1DC] text-[11px] text-[#FF6B8B] font-bold flex items-center justify-center space-x-1.5">
              <Mail className="w-3.5 h-3.5" />
              <span>Samar notified at {SAMAR_EMAIL} 💌</span>
            </div>

            <button
              onClick={() => {
                setHasForgiven(false);
                setRefusalCount(0);
                setRefusalPosition({ x: 0, y: 0 });
              }}
              className="mt-4 text-[11px] text-[#888] hover:text-[#FF6B8B] underline flex items-center justify-center space-x-1 mx-auto font-bold"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Reset treaty buttons</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
