import React, { useState } from 'react';
import { Heart, Music, VolumeX, Sparkles, Edit2, Check, Mail } from 'lucide-react';
import { romanticAudio } from '../utils/audioSynth';

interface NavbarProps {
  partnerName: string;
  onUpdatePartnerName: (name: string) => void;
  totalLikes: number;
  onOpenReplyModal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  partnerName,
  onUpdatePartnerName,
  totalLikes,
  onOpenReplyModal
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isEditingName, setIsEditingName] = useState(false);
  const [tempName, setTempName] = useState(partnerName);

  const toggleMusic = () => {
    const active = romanticAudio.toggle();
    setIsPlaying(active);
  };

  const handleSaveName = () => {
    if (tempName.trim()) {
      onUpdatePartnerName(tempName.trim());
    }
    setIsEditingName(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b-2 border-[#FFD1DC] px-4 py-3 shadow-xs">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
        {/* Title / Names */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-[#FF6B8B] flex items-center justify-center text-white shadow-sm transition-transform hover:scale-105">
            <Heart className="w-5 h-5 fill-white text-white" />
          </div>

          <div className="flex items-center space-x-2">
            <span className="font-serif-title text-xl font-bold text-[#333]">
              Samar &amp;
            </span>

            {isEditingName ? (
              <div className="flex items-center space-x-1.5">
                <input
                  type="text"
                  value={tempName}
                  onChange={(e) => setTempName(e.target.value)}
                  className="px-2.5 py-1 text-sm bg-[#FFF0F3] border-2 border-[#FFD1DC] rounded-full focus:outline-none focus:border-[#FF6B8B] w-32 text-[#FF6B8B] font-bold font-serif-title"
                  placeholder="My Love"
                  autoFocus
                  onKeyDown={(e) => e.key === 'Enter' && handleSaveName()}
                />
                <button
                  onClick={handleSaveName}
                  className="p-1 text-white bg-[#FF6B8B] hover:bg-[#ff5277] rounded-full shadow-xs"
                  title="Save name"
                >
                  <Check className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setIsEditingName(true)}
                className="group flex items-center space-x-1.5 font-serif-title text-xl font-bold text-[#FF6B8B] hover:text-[#ff5277] border-b-2 border-dashed border-[#FFD1DC] hover:border-[#FF6B8B] pb-0.5"
                title="Click to customize nickname"
              >
                <span>{partnerName}</span>
                <Edit2 className="w-3 h-3 text-[#FF6B8B] opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            )}
          </div>
        </div>

        {/* Quick Nav links */}
        <nav className="hidden lg:flex items-center space-x-1 text-xs font-semibold text-[#666]">
          <a href="#letter" className="px-3 py-1.5 rounded-full hover:bg-[#FFF0F3] hover:text-[#FF6B8B] transition-colors">
            Letter
          </a>
          <a href="#memories" className="px-3 py-1.5 rounded-full hover:bg-[#FFF0F3] hover:text-[#FF6B8B] transition-colors">
            Memories ({11})
          </a>
          <a href="#statements" className="px-3 py-1.5 rounded-full hover:bg-[#FFF0F3] hover:text-[#FF6B8B] transition-colors">
            Statements
          </a>
          <a href="#coupons" className="px-3 py-1.5 rounded-full hover:bg-[#FFF0F3] hover:text-[#FF6B8B] transition-colors">
            Coupons
          </a>
          <a href="#forgive-meter" className="px-3 py-1.5 rounded-full hover:bg-[#FFF0F3] hover:text-[#FF6B8B] transition-colors">
            Peace Treaty
          </a>
          <a href="#notes-board" className="px-3 py-1.5 rounded-full hover:bg-[#FFF0F3] hover:text-[#FF6B8B] transition-colors">
            Love Notes
          </a>
        </nav>

        {/* Right side controls: Reply button, Audio toggle & total hearts */}
        <div className="flex items-center space-x-2">
          {/* Direct Reply to Samar button */}
          {onOpenReplyModal && (
            <button
              onClick={onOpenReplyModal}
              className="flex items-center space-x-1.5 px-3.5 py-1.5 bg-[#FF6B8B] hover:bg-[#ff5277] text-white rounded-full text-xs font-bold shadow-md shadow-[#FF6B8B]/20 transition-all hover:scale-105 cursor-pointer"
              title="Send an email message directly to Samar"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Reply to Samar 💌</span>
            </button>
          )}

          {/* Audio toggle button */}
          <button
            onClick={toggleMusic}
            id="music-toggle-btn"
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all shadow-sm ${
              isPlaying
                ? 'bg-[#FF6B8B] text-white shadow-[#FF6B8B]/30 animate-pulse'
                : 'bg-white hover:bg-[#FFF0F3] text-[#4A4A4A] border border-[#FFD1DC]'
            }`}
            title="Play / Pause 'أهو عاش ولا كان اللي يبكيك'"
          >
            {isPlaying ? (
              <>
                <Music className="w-3.5 h-3.5 animate-bounce" />
                <span className="hidden sm:inline">أهو عاش 🎵</span>
              </>
            ) : (
              <>
                <VolumeX className="w-3.5 h-3.5 text-[#FF6B8B]" />
                <span className="hidden sm:inline">Play 'أهو عاش' 🎶</span>
              </>
            )}
          </button>

          {/* Hearts counter badge */}
          <div className="hidden sm:flex items-center space-x-1 bg-white border-2 border-[#FFD1DC] text-[#FF6B8B] px-3 py-1 rounded-full text-xs font-bold shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#FFD93D] fill-[#FFD93D]" />
            <span>{totalLikes} Hearts</span>
          </div>
        </div>
      </div>
    </header>
  );
};

