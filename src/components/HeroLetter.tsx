import React, { useState } from 'react';
import { Heart, Sparkles, Send, ShieldCheck, Smile, Mail } from 'lucide-react';
import { sendNotificationToSamar } from '../utils/notification';
import confetti from 'canvas-confetti';

interface HeroLetterProps {
  partnerName: string;
  onOpenReplyModal?: () => void;
}

export const HeroLetter: React.FC<HeroLetterProps> = ({ partnerName, onOpenReplyModal }) => {
  const [isSealBroken, setIsSealBroken] = useState(true);
  const [heartsSprinkled, setHeartsSprinkled] = useState(0);

  const handleSprinkleHearts = () => {
    const nextCount = heartsSprinkled + 1;
    setHeartsSprinkled(nextCount);

    sendNotificationToSamar({
      type: 'reply_message',
      senderName: partnerName,
      subject: `🤗 [Virtual Hug Received] ${partnerName} sent you a hug!`,
      message: `${partnerName} just clicked "Send Samar a Hug" on your love letter (${nextCount} hugs given)! 💖`,
      details: 'Sent from the romantic letter card.',
      moodEmoji: '🤗'
    });

    confetti({
      particleCount: 25,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#fda4af', '#fb7185', '#e11d48', '#ffe4e6']
    });
  };

  return (
    <section id="letter" className="relative pt-6 pb-12 px-4">
      {/* Background soft ambient glows */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 bg-[#FFD1DC]/40 rounded-full blur-3xl pointer-events-none -z-10"></div>
      
      <div className="max-w-3xl mx-auto">
        {/* Header Tag */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center space-x-2 bg-white border-2 border-[#FFD1DC] text-[#FF6B8B] px-4 py-1.5 rounded-full text-xs font-bold tracking-wide uppercase shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#FFD93D] fill-[#FFD93D]" />
            <span>A Special Message For You</span>
            <Sparkles className="w-3.5 h-3.5 text-[#FFD93D] fill-[#FFD93D]" />
          </div>

          <h1 className="font-serif-title text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#333] mt-3 tracking-tight">
            I'm So Sorry, <br className="hidden sm:inline" /><span className="text-[#FF6B8B]">My Favorite Person ({partnerName}).</span>
          </h1>
          <p className="text-[#666] text-sm sm:text-base mt-2 max-w-lg mx-auto">
            I've been replaying yesterday over and over. I hate that I let a small misunderstanding cloud such a beautiful day. You mean everything to me.
          </p>
        </div>

        {/* The Romantic Letter Parchment Card */}
        <div className="relative bg-white border-2 border-[#FFD1DC] rounded-[36px] sm:rounded-[40px] shadow-lg p-6 sm:p-10 transition-all duration-300 overflow-hidden">
          {/* Decorative vibrant color blobs */}
          <div className="absolute -top-6 -right-6 w-28 h-28 bg-[#FFD93D] rounded-full opacity-20 pointer-events-none"></div>
          <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-[#BDE0FE] rounded-full opacity-25 pointer-events-none"></div>

          {/* Letter Salutation */}
          <div className="border-b-2 border-[#FFD1DC]/60 pb-4 mb-6 relative z-10 flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-widest text-[#FF6B8B] font-bold">
                August 24 • From Samar with Love
              </p>
              <h2 className="font-serif-title text-xl sm:text-2xl font-bold text-[#333] mt-1">
                Dearest {partnerName},
              </h2>
            </div>
            <div className="border-2 border-[#FFD1DC] p-2 rounded-2xl bg-[#FFF0F3] text-center shadow-xs hidden xs:block">
              <span className="text-xl block">🦋</span>
              <span className="text-[9px] font-mono font-bold text-[#FF6B8B] uppercase tracking-widest">
                Samar ♥
              </span>
            </div>
          </div>

          {/* Letter Body */}
          <div className="space-y-4 text-[#4A4A4A] leading-relaxed text-sm sm:text-base font-normal relative z-10">
            <p>
              I'm writing this because I really hate knowing that I caused any negative feelings or distance between us yesterday. I was stubborn, overreacted, and I didn't listen the way you deserve to be listened to. For that, <strong className="font-bold text-[#333] underline decoration-[#FF6B8B] decoration-2">I am truly and sincerely sorry.</strong>
            </p>

            <p>
              When I look back at yesterday, what stands out to me isn't the argument—it's everything else. It's holding your hand across the table (<span className="text-[#FF6B8B] font-bold">"better 🤍🦢"</span>), taking goofy selfie angles, laughing at ridiculous face filters, walking side by side in the morning sun, and resting my head knowing I'm next to my favorite human.
            </p>

            {/* Vibrant callout cards matching theme */}
            <div className="space-y-2.5 my-5">
              <div className="flex items-start gap-3 p-3.5 bg-[#FFF0F3] border border-[#FFD1DC] rounded-2xl">
                <span className="text-xl">✨</span>
                <p className="text-xs sm:text-sm italic font-medium text-[#4A4A4A]">
                  "I'm sorry I was stubborn when you were just trying to help and make us happy."
                </p>
              </div>
              <div className="flex items-start gap-3 p-3.5 bg-[#FFF9E6] border border-[#FFE082] rounded-2xl">
                <span className="text-xl">☀️</span>
                <p className="text-xs sm:text-sm italic font-medium text-[#4A4A4A]">
                  "I promise to always listen with patience before reacting or getting defensive."
                </p>
              </div>
              <div className="flex items-start gap-3 p-3.5 bg-[#E8F8F5] border border-[#A7F3D0] rounded-2xl">
                <span className="text-xl">🌈</span>
                <p className="text-xs sm:text-sm italic font-medium text-[#4A4A4A]">
                  "Let's go back to how happy and goofy we were in all 11 snapshots from yesterday."
                </p>
              </div>
            </div>

            <p>
              You bring so much calm, laughter, and security into my life. Even when I make mistakes or get moody, you still treat me with kindness. I never want my bad days to take away your smile.
            </p>

            <p>
              I made this website so we can look back at our 11 snapshots from yesterday, laugh at our silly moments, and start fresh today with zero bad vibes. I love you more than words!
            </p>
          </div>

          {/* Signoff */}
          <div className="mt-8 pt-6 border-t-2 border-[#FFD1DC]/60 flex flex-wrap items-end justify-between gap-4 relative z-10">
            <div>
              <p className="text-xs text-[#666] font-medium">With all my love &amp; 1000 hugs,</p>
              <p className="font-handwriting text-3xl sm:text-4xl text-[#FF6B8B] font-bold mt-1">
                Samar 🦋
              </p>
              <p className="text-[11px] text-[#888] font-mono mt-0.5">Your one &amp; only partner</p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {onOpenReplyModal && (
                <button
                  onClick={onOpenReplyModal}
                  className="flex items-center space-x-1.5 px-5 py-2.5 bg-white hover:bg-[#FFF0F3] border-2 border-[#FFD1DC] hover:border-[#FF6B8B] text-[#FF6B8B] rounded-full text-xs font-bold shadow-xs transition-all hover:scale-105"
                >
                  <Mail className="w-4 h-4" />
                  <span>Reply to Samar 💌</span>
                </button>
              )}

              {/* Quick interactive love sprinkle button */}
              <button
                onClick={handleSprinkleHearts}
                className="flex items-center space-x-2 px-5 py-2.5 bg-[#FF6B8B] hover:bg-[#ff5277] text-white rounded-full text-xs font-bold shadow-md shadow-[#FF6B8B]/20 transition-all hover:scale-105 active:scale-95"
              >
                <Heart className="w-4 h-4 fill-white text-white" />
                <span>Send Samar a Hug ♥ ({heartsSprinkled})</span>
              </button>
            </div>
          </div>
        </div>

        {/* Quick jump highlights banner */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
          <a
            href="#memories"
            className="p-3.5 bg-white border-2 border-[#FFD1DC] rounded-2xl hover:border-[#FF6B8B] hover:bg-[#FFF0F3] transition-all text-xs font-bold text-[#4A4A4A] hover:text-[#FF6B8B] flex items-center justify-center space-x-2 shadow-xs"
          >
            <span>📸</span>
            <span>11 Moments from Yesterday</span>
          </a>
          <a
            href="#coupons"
            className="p-3.5 bg-white border-2 border-[#FFD1DC] rounded-2xl hover:border-[#FF6B8B] hover:bg-[#FFF0F3] transition-all text-xs font-bold text-[#4A4A4A] hover:text-[#FF6B8B] flex items-center justify-center space-x-2 shadow-xs"
          >
            <span>🎟️</span>
            <span>Redeem Peace Offerings</span>
          </a>
          <a
            href="#forgive-meter"
            className="p-3.5 bg-white border-2 border-[#FFD1DC] rounded-2xl hover:border-[#FF6B8B] hover:bg-[#FFF0F3] transition-all text-xs font-bold text-[#4A4A4A] hover:text-[#FF6B8B] flex items-center justify-center space-x-2 shadow-xs"
          >
            <span>🕊️</span>
            <span>The Forgiveness Gauge</span>
          </a>
        </div>
      </div>
    </section>
  );
};
