import React from 'react';
import { MemoryPhoto } from '../types';
import { Heart, Sparkles, Coffee, Moon, Sun, Camera, Smile } from 'lucide-react';

interface PhotoArtVisualProps {
  photo: MemoryPhoto;
  className?: string;
}

export const PhotoArtVisual: React.FC<PhotoArtVisualProps> = ({ photo, className = '' }) => {
  // If custom uploaded image exists, show it directly
  if (photo.customImageDataUrl) {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-neutral-900 ${className}`}>
        <img
          src={photo.customImageDataUrl}
          alt={photo.title}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        />
        {photo.sticker && (
          <span className="absolute bottom-2 right-2 bg-black/60 backdrop-blur-md px-2 py-1 rounded-full text-xs text-white">
            {photo.sticker}
          </span>
        )}
      </div>
    );
  }

  // Artistic stylized rendering faithfully representing each uploaded photo
  switch (photo.artTheme) {
    case 'hands_white':
      return (
        <div className={`relative w-full h-full bg-gradient-to-b from-[#e8ded6] via-[#dfd3c9] to-[#cfbfb2] flex items-center justify-center overflow-hidden ${className}`}>
          {/* Table background */}
          <div className="absolute inset-0 bg-[radial-gradient(#d6c7ba_1px,transparent_1px)] [background-size:16px_16px] opacity-40"></div>
          
          {/* Center hand-holding composition */}
          <div className="relative flex flex-col items-center">
            <div className="w-32 h-32 rounded-full bg-[#f3eae3]/80 shadow-inner flex items-center justify-center p-4 border border-[#d8c7ba]">
              <div className="relative flex items-center justify-center space-x-[-12px]">
                {/* Hand 1 */}
                <div className="w-14 h-18 bg-[#dfbca4] rounded-2xl rotate-[-15deg] shadow-md border-b-2 border-[#caa38b] flex items-center justify-center">
                  <div className="w-8 h-1 bg-[#d4af37] rounded-full mt-8 shadow-sm"></div>
                </div>
                {/* Hand 2 */}
                <div className="w-14 h-18 bg-[#cba48b] rounded-2xl rotate-[15deg] shadow-lg border-b-2 border-[#b58c73] flex items-center justify-center">
                  <div className="w-8 h-2 bg-neutral-800 rounded-sm mt-8 shadow-sm"></div>
                </div>
              </div>
            </div>

            {/* floating badge from photo */}
            <div className="mt-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full shadow-md border border-rose-100 flex items-center space-x-1 animate-bounce">
              <span className="text-xs font-semibold text-neutral-700 tracking-wide">better</span>
              <span className="text-sm">🤍</span>
              <span className="text-sm">🦢</span>
            </div>
          </div>

          <div className="absolute bottom-2 left-2 text-[10px] text-neutral-500 font-mono">
            Tabletop • Hand in Hand
          </div>
        </div>
      );

    case 'insta_post':
      return (
        <div className={`relative w-full h-full bg-gradient-to-br from-[#2a382c] via-[#1f2820] to-[#121913] text-white p-3 flex flex-col justify-between overflow-hidden ${className}`}>
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 rounded-full bg-emerald-400/30 border border-emerald-300 flex items-center justify-center text-[10px] font-bold text-emerald-200">
                S
              </div>
              <span className="text-[11px] font-medium text-emerald-100">@samarr.hassan21</span>
            </div>
            <span className="text-[10px] bg-emerald-950/80 text-emerald-300 px-2 py-0.5 rounded-full border border-emerald-800/60">
              New Post
            </span>
          </div>

          {/* Couple center portrait */}
          <div className="my-auto flex items-center justify-center space-x-3 py-2">
            {/* Partner */}
            <div className="flex flex-col items-center">
              <div className="w-14 h-14 rounded-full bg-[#405642] border-2 border-emerald-300 flex items-center justify-center shadow-lg">
                <span className="text-2xl">🧔‍♂️</span>
              </div>
              <span className="text-[10px] text-emerald-200 mt-1 font-medium">My Love</span>
            </div>
            {/* Samar */}
            <div className="flex flex-col items-center">
              <div className="w-14 h-14 rounded-full bg-[#273829] border-2 border-pink-300 flex items-center justify-center shadow-lg">
                <span className="text-2xl">🧕</span>
              </div>
              <span className="text-[10px] text-pink-200 mt-1 font-medium">Samar 🦋</span>
            </div>
          </div>

          {/* Bottom tag */}
          <div className="bg-white/10 backdrop-blur-md rounded-lg p-2 flex items-center justify-between">
            <span className="text-[11px] font-semibold text-rose-100">SAMAR 🦋</span>
            <div className="flex items-center space-x-1 text-rose-300 text-xs">
              <Heart className="w-3.5 h-3.5 fill-rose-400 text-rose-400" />
              <span>Forever</span>
            </div>
          </div>
        </div>
      );

    case 'shades_bw':
      return (
        <div className={`relative w-full h-full bg-gradient-to-b from-neutral-900 via-neutral-800 to-neutral-950 text-white flex flex-col items-center justify-center p-4 overflow-hidden ${className}`}>
          {/* Monochrome scanlines effect */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:100%_4px] pointer-events-none"></div>
          
          <div className="relative flex items-center space-x-2">
            <div className="w-16 h-16 rounded-2xl bg-neutral-700 border border-neutral-500 flex items-center justify-center shadow-xl">
              <span className="text-3xl">🧔‍♂️</span>
            </div>
            <div className="w-16 h-16 rounded-2xl bg-neutral-700 border border-neutral-500 flex flex-col items-center justify-center shadow-xl relative">
              <span className="text-3xl">🧕</span>
              {/* Thug life glasses on Samar */}
              <div className="absolute top-4 bg-black px-2 py-0.5 rounded text-[8px] font-mono tracking-tighter text-white border border-white/40 shadow-md">
                🕶️ DEAL WITH IT
              </div>
            </div>
          </div>

          <div className="mt-4 px-3 py-1 bg-white/10 rounded-full text-xs font-mono tracking-widest text-neutral-300 border border-white/20 flex items-center space-x-1">
            <span>B&W SILLINESS</span>
            <span>😎✨</span>
          </div>
        </div>
      );

    case 'angles':
      return (
        <div className={`relative w-full h-full bg-gradient-to-tr from-[#1b261e] via-[#314035] to-[#45372d] text-white flex flex-col items-center justify-center p-4 overflow-hidden ${className}`}>
          {/* Ceiling warm spotlight effect */}
          <div className="absolute top-0 w-32 h-32 bg-amber-200/20 rounded-full blur-xl"></div>
          
          <div className="relative text-center">
            <Camera className="w-8 h-8 text-amber-300 mx-auto mb-2 animate-pulse" />
            <p className="text-xs font-medium text-amber-100 tracking-wide uppercase">Candid Low Angle</p>
            <p className="text-[11px] text-amber-200/80 mt-1 font-serif italic">"Best moments happen unplanned"</p>
          </div>

          <div className="absolute bottom-2 right-2 text-xs bg-amber-950/70 border border-amber-500/30 px-2 py-0.5 rounded text-amber-200">
            Floral & Green 🌿
          </div>
        </div>
      );

    case 'lipstick_palm':
      return (
        <div className={`relative w-full h-full bg-gradient-to-br from-[#f6ebe6] via-[#eee0d7] to-[#d8c3b5] flex flex-col items-center justify-center p-3 overflow-hidden ${className}`}>
          {/* Palm representation with lipstick print */}
          <div className="relative w-28 h-32 bg-[#e8c6b0] rounded-3xl shadow-md border border-[#cfa48c] flex flex-col items-center justify-center">
            {/* The lipstick kiss */}
            <div className="w-16 h-12 rounded-full border-2 border-rose-600/80 bg-rose-500/30 flex items-center justify-center shadow-inner rotate-[-10deg]">
              <span className="text-2xl filter drop-shadow">💋</span>
            </div>
            <span className="text-[9px] font-handwriting text-rose-900 mt-1 font-bold">
              Samar was here
            </span>
          </div>

          {/* Lime bottle accessory */}
          <div className="absolute top-2 right-2 flex items-center space-x-1 bg-lime-500/20 border border-lime-500/40 rounded-full px-2 py-0.5">
            <span className="text-xs">🥤</span>
            <span className="text-[10px] font-semibold text-lime-900">400ml Cold Drink</span>
          </div>

          <div className="mt-2 text-center">
            <span className="text-[11px] font-semibold text-rose-800 bg-white/80 px-2.5 py-0.5 rounded-full shadow-sm">
              My Kiss On Your Hand
            </span>
          </div>
        </div>
      );

    case 'park_sunny':
      return (
        <div className={`relative w-full h-full bg-gradient-to-b from-[#78b9d7] via-[#a8d4e6] to-[#e4cb9c] p-3 flex flex-col justify-between overflow-hidden ${className}`}>
          {/* Sun in sky */}
          <div className="flex justify-between items-start">
            <div className="flex items-center space-x-1 bg-amber-100/90 backdrop-blur-sm px-2 py-0.5 rounded-full text-amber-900 text-[10px] font-semibold">
              <Sun className="w-3 h-3 text-amber-600 animate-spin" style={{ animationDuration: '12s' }} />
              <span>Sunny Morning Walk</span>
            </div>
            <span className="text-xl">🌴</span>
          </div>

          {/* Center Quote Banner representing his red shirt */}
          <div className="my-auto bg-[#c84b31] text-white p-2.5 rounded-xl shadow-lg border border-red-400/30 text-center">
            <p className="text-[10px] uppercase tracking-wider text-red-100 font-medium">Shirt Quote</p>
            <p className="text-xs font-serif font-bold italic mt-0.5 text-white leading-tight">
              "There are only two ways to live your life..."
            </p>
          </div>

          <div className="bg-white/80 backdrop-blur-sm text-[10px] text-neutral-800 rounded px-2 py-1 flex items-center justify-between">
            <span>White Hijab & Red Shirt</span>
            <span>☀️👫</span>
          </div>
        </div>
      );

    case 'funny_faces':
      return (
        <div className={`relative w-full h-full bg-gradient-to-tr from-[#3a2238] via-[#5c2b4d] to-[#24132b] text-white flex flex-col items-center justify-center p-3 overflow-hidden ${className}`}>
          {/* Star & Moon ceiling decor */}
          <div className="absolute top-2 left-0 right-0 flex justify-around text-amber-300 text-sm">
            <span>🌙</span>
            <span>⭐</span>
            <span>🌙</span>
            <span>⭐</span>
          </div>

          <div className="my-auto flex items-center space-x-3">
            <div className="w-14 h-14 rounded-full bg-pink-900/60 border-2 border-pink-400 flex items-center justify-center shadow-lg scale-110">
              <span className="text-3xl animate-pulse">🤪</span>
            </div>
            <div className="w-14 h-14 rounded-full bg-purple-900/60 border-2 border-purple-400 flex items-center justify-center shadow-lg scale-110">
              <span className="text-3xl animate-pulse">😜</span>
            </div>
          </div>

          <div className="bg-white/15 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold text-pink-200 border border-pink-400/30">
            Fish-Eye Filter Madness! 🤣
          </div>
        </div>
      );

    case 'cafe_sunset':
      return (
        <div className={`relative w-full h-full bg-gradient-to-b from-[#2b1810] via-[#42251a] to-[#593424] text-amber-100 p-3 flex flex-col justify-between overflow-hidden ${className}`}>
          <div className="flex justify-between items-center text-[10px] text-amber-300/80">
            <span className="flex items-center space-x-1">
              <Coffee className="w-3.5 h-3.5" />
              <span>Cafe Mood</span>
            </span>
            <span className="font-mono bg-amber-950/80 px-2 py-0.5 rounded border border-amber-700/50">
              5:55 PM
            </span>
          </div>

          <div className="my-auto text-center py-2">
            <div className="inline-block p-3 rounded-full bg-amber-500/10 border border-amber-400/20 mb-1">
              <span className="text-3xl">☕</span>
            </div>
            <p className="text-xs font-serif italic text-amber-200">"Warm lights & cozy moments with you"</p>
          </div>

          {/* Tablecloth pattern hint */}
          <div className="h-4 w-full bg-[repeating-linear-gradient(45deg,#b45309_0,#b45309_4px,#047857_4px,#047857_8px)] rounded opacity-75"></div>
        </div>
      );

    case 'crescent_arch':
      return (
        <div className={`relative w-full h-full bg-gradient-to-b from-[#1e131d] via-[#352132] to-[#251523] text-purple-100 p-3 flex flex-col justify-between overflow-hidden ${className}`}>
          <div className="flex justify-between items-center">
            <Moon className="w-4 h-4 text-amber-300" />
            <span className="text-xs font-serif text-amber-200">Ramadan & Stars 🌙</span>
            <Sparkles className="w-4 h-4 text-amber-300" />
          </div>

          <div className="my-auto text-center">
            <div className="w-16 h-20 mx-auto rounded-t-full border-2 border-amber-400/40 bg-amber-950/30 flex flex-col items-center justify-center p-2 shadow-inner">
              <span className="text-2xl">👩‍❤️‍👨</span>
            </div>
            <p className="text-[11px] font-handwriting text-amber-200 mt-2 text-lg">Under the wooden arch</p>
          </div>

          <div className="text-[10px] text-center text-purple-300/80 bg-purple-950/60 py-0.5 rounded">
            Wrapped in Warmth & Love
          </div>
        </div>
      );

    case 'emerald_ring':
      return (
        <div className={`relative w-full h-full bg-gradient-to-br from-[#1b2b24] via-[#111f19] to-[#0c1410] text-emerald-100 p-3 flex flex-col justify-between overflow-hidden ${className}`}>
          <div className="flex justify-between items-center text-[10px] text-emerald-300">
            <span>Promise Ring</span>
            <span>💍💚</span>
          </div>

          <div className="my-auto flex flex-col items-center">
            <div className="relative w-20 h-20 rounded-full bg-emerald-950/80 border-2 border-emerald-400/50 flex items-center justify-center shadow-lg">
              <div className="w-8 h-8 rounded-full border-2 border-amber-300 flex items-center justify-center">
                <div className="w-4 h-4 bg-emerald-400 rotate-45 shadow-[0_0_12px_#34d399]"></div>
              </div>
            </div>
            <p className="text-xs font-semibold text-emerald-200 mt-2">Emerald Promise</p>
            <p className="text-[10px] text-emerald-400/80 font-serif italic">"Hand in hand, forever"</p>
          </div>

          <div className="bg-emerald-950/90 text-center py-1 rounded text-[10px] text-emerald-300 border border-emerald-800/60">
            Our Bond Is Unbreakable
          </div>
        </div>
      );

    case 'white_sneakers':
      return (
        <div className={`relative w-full h-full bg-gradient-to-b from-[#3a3a3a] via-[#2d2d2d] to-[#1e1e1e] text-neutral-200 p-3 flex flex-col justify-between overflow-hidden ${className}`}>
          <div className="flex justify-between items-center text-[10px] text-neutral-400">
            <span>Overhead Footwear Snapshot</span>
            <span>👟👟</span>
          </div>

          {/* Two pairs of white sneakers */}
          <div className="my-auto flex items-center justify-center space-x-6">
            {/* Her sneakers */}
            <div className="flex flex-col items-center">
              <div className="flex space-x-1">
                <div className="w-5 h-10 bg-white rounded-full shadow-md border border-neutral-300"></div>
                <div className="w-5 h-10 bg-white rounded-full shadow-md border border-neutral-300"></div>
              </div>
              <span className="text-[9px] text-rose-300 mt-1 font-medium">Samar</span>
            </div>

            {/* His sneakers */}
            <div className="flex flex-col items-center">
              <div className="flex space-x-1">
                <div className="w-6 h-12 bg-white rounded-full shadow-md border border-neutral-300"></div>
                <div className="w-6 h-12 bg-white rounded-full shadow-md border border-neutral-300"></div>
              </div>
              <span className="text-[9px] text-blue-300 mt-1 font-medium">My Guy</span>
            </div>
          </div>

          <div className="bg-neutral-800 text-center py-1 rounded text-[10px] text-neutral-300 border border-neutral-700">
            Walking Every Step Side by Side
          </div>
        </div>
      );

    default:
      return (
        <div className={`w-full h-full bg-rose-50 flex items-center justify-center ${className}`}>
          <Heart className="w-12 h-12 text-rose-400 fill-rose-200 animate-pulse" />
        </div>
      );
  }
};
