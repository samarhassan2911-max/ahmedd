import React from 'react';
import { Heart, Sparkles, Image as ImageIcon, RotateCcw } from 'lucide-react';

interface FooterProps {
  partnerName: string;
  onOpenPhotoManager: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  partnerName,
  onOpenPhotoManager
}) => {
  return (
    <footer className="mt-16 bg-white border-t-2 border-[#FFD1DC] py-14 px-4 text-center relative overflow-hidden">
      <div className="max-w-3xl mx-auto space-y-4 relative z-10">
        {/* Decorative stamp */}
        <div className="w-14 h-14 rounded-full bg-[#FFF0F3] border-2 border-[#FFD1DC] flex items-center justify-center mx-auto text-[#FF6B8B] shadow-sm">
          <Heart className="w-7 h-7 fill-[#FF6B8B] text-[#FF6B8B] animate-pulse" />
        </div>

        <h3 className="font-serif-title text-xl sm:text-2xl font-extrabold text-[#333]">
          Here's to Many More Laughs &amp; Sweet Memories Together
        </h3>

        <p className="font-handwriting text-2xl sm:text-3xl text-[#FF6B8B] font-bold">
          "I love you, my {partnerName}. Yesterday, today, and always."
        </p>

        <p className="text-xs text-[#666] font-normal max-w-md mx-auto">
          Crafted with care, honest friendly words, and 11 unforgettable snapshots from our day before.
        </p>

        <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={onOpenPhotoManager}
            className="flex items-center space-x-1.5 px-5 py-2.5 bg-white hover:bg-[#FFF0F3] border-2 border-[#FFD1DC] hover:border-[#FF6B8B] text-[#FF6B8B] text-xs font-bold rounded-full shadow-xs transition-all hover:scale-105"
          >
            <ImageIcon className="w-3.5 h-3.5" />
            <span>Manage / Upload Photo Files</span>
          </button>
        </div>

        <div className="text-[11px] text-[#888] font-mono font-medium pt-4 border-t-2 border-[#FFD1DC]/60">
          Samar 🦋 &amp; {partnerName} • Forever Team
        </div>
      </div>
    </footer>
  );
};
