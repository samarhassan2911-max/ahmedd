import React, { useState } from 'react';
import { MemoryPhoto } from '../types';
import { PhotoArtVisual } from './PhotoArtVisual';
import {
  Heart,
  RotateCw,
  Maximize2,
  Upload,
  Sparkles,
  Filter,
  Camera,
  Image as ImageIcon
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface MemoryGalleryProps {
  photos: MemoryPhoto[];
  onToggleLike: (photoId: string) => void;
  onUpdatePhoto: (photoId: string, updatedFields: Partial<MemoryPhoto>) => void;
  onOpenLightbox: (photo: MemoryPhoto) => void;
}

export const MemoryGallery: React.FC<MemoryGalleryProps> = ({
  photos,
  onToggleLike,
  onUpdatePhoto,
  onOpenLightbox
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});

  const toggleFlip = (id: string) => {
    setFlippedCards((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handleLike = (e: React.MouseEvent, photoId: string) => {
    e.stopPropagation();
    onToggleLike(photoId);
    confetti({
      particleCount: 15,
      spread: 45,
      origin: {
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight
      },
      colors: ['#f43f5e', '#fb7185', '#fda4af']
    });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, photoId: string) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          onUpdatePhoto(photoId, {
            customImageDataUrl: event.target.result as string
          });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const filteredPhotos = photos.filter((p) => {
    if (activeCategory === 'all') return true;
    return p.category === activeCategory;
  });

  return (
    <section id="memories" className="py-12 px-4 max-w-6xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-8">
        <div className="inline-flex items-center space-x-2 bg-white text-[#FF6B8B] border-2 border-[#FFD1DC] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-2 shadow-xs">
          <Camera className="w-3.5 h-3.5" />
          <span>Our Visual Diary • Yesterday</span>
        </div>
        <h2 className="font-serif-title text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#333]">
          Remembering Yesterday &amp; Every Smile
        </h2>
        <p className="text-[#666] text-sm mt-2 font-normal">
          11 snapshots from our day together. Click any polaroid to flip it and read my private memory note, or upload your exact photo file!
        </p>
      </div>

      {/* Category filter tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
        {[
          { id: 'all', label: 'All 11 Moments', count: photos.length },
          { id: 'romantic', label: 'Romantic & Sweet 🤍', count: photos.filter(p => p.category === 'romantic').length },
          { id: 'goofy', label: 'Goofy & Hilarious 🤪', count: photos.filter(p => p.category === 'goofy').length },
          { id: 'cozy', label: 'Cozy Cafe & Night ☕', count: photos.filter(p => p.category === 'cozy').length },
          { id: 'promise', label: 'Promises & Bond 💍', count: photos.filter(p => p.category === 'promise').length },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveCategory(tab.id)}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
              activeCategory === tab.id
                ? 'bg-[#FF6B8B] text-white shadow-md shadow-[#FF6B8B]/20 scale-105'
                : 'bg-white border-2 border-[#FFD1DC] text-[#666] hover:bg-[#FFF0F3] hover:text-[#FF6B8B]'
            }`}
          >
            {tab.label} ({tab.count})
          </button>
        ))}
      </div>

      {/* Polaroid Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredPhotos.map((photo, index) => {
          const isFlipped = !!flippedCards[photo.id];
          // Rotational tilts matching design theme
          const rotations = ['rotate-[-2deg]', 'rotate-[3deg]', 'rotate-[1deg]', 'rotate-[-1.5deg]'];
          const tilt = rotations[index % rotations.length];

          return (
            <div
              key={photo.id}
              className={`group perspective-1000 transform transition-transform duration-300 hover:scale-[1.03] ${tilt}`}
            >
              <div
                className={`relative w-full h-[460px] transition-transform duration-700 transform-style-3d ${
                  isFlipped ? 'rotate-y-180' : ''
                }`}
              >
                {/* FRONT OF POLAROID */}
                <div className="absolute inset-0 backface-hidden bg-white p-4 pb-6 rounded-[28px] shadow-md border-2 border-[#FFD1DC] flex flex-col justify-between overflow-hidden">
                  {/* Washi Tape Header Decoration */}
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-6 bg-[#FFD93D]/60 backdrop-blur-xs border-y border-[#FFE082] rotate-[-2deg] shadow-xs z-10 rounded-xs"></div>

                  {/* Photo Visual Frame */}
                  <div className="relative w-full h-64 rounded-2xl overflow-hidden border-2 border-[#FFD1DC]/50 shadow-inner bg-stone-900 group">
                    <PhotoArtVisual photo={photo} />

                    {/* Action overlay buttons */}
                    <div className="absolute top-2 right-2 flex items-center space-x-1.5 opacity-90 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenLightbox(photo);
                        }}
                        className="p-1.5 bg-black/60 hover:bg-black/80 backdrop-blur-md rounded-full text-white shadow-xs"
                        title="View Fullscreen"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                      </button>

                      <label
                        className="p-1.5 bg-black/60 hover:bg-black/80 backdrop-blur-md rounded-full text-white shadow-xs cursor-pointer"
                        title="Upload your original JPEG photo"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Upload className="w-3.5 h-3.5" />
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => handleFileUpload(e, photo.id)}
                        />
                      </label>
                    </div>

                    {/* Category pill */}
                    <div className="absolute bottom-2 left-2 bg-white/95 backdrop-blur-sm text-[#FF6B8B] font-bold text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow-xs border border-[#FFD1DC]">
                      {photo.category}
                    </div>
                  </div>

                  {/* Polaroid Bottom Caption area */}
                  <div className="mt-3 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between">
                        <h3 className="font-serif-title font-bold text-[#333] text-base line-clamp-1">
                          {photo.title}
                        </h3>
                        <span className="text-[11px] font-mono text-[#888]">
                          {photo.timeTag || photo.date}
                        </span>
                      </div>
                      <p className="text-xs text-[#666] font-normal mt-1 line-clamp-2">
                        {photo.description}
                      </p>
                    </div>

                    {/* Footer Controls: Like button + Flip button */}
                    <div className="mt-3 pt-2.5 border-t border-[#FFD1DC]/60 flex items-center justify-between">
                      <button
                        onClick={(e) => handleLike(e, photo.id)}
                        className="flex items-center space-x-1 text-xs font-bold text-[#FF6B8B] hover:text-[#ff5277] bg-[#FFF0F3] hover:bg-[#FFE4EA] border border-[#FFD1DC] px-3 py-1 rounded-full transition-colors shadow-2xs"
                      >
                        <Heart className="w-3.5 h-3.5 fill-[#FF6B8B] text-[#FF6B8B]" />
                        <span>{photo.likesCount}</span>
                      </button>

                      <button
                        onClick={() => toggleFlip(photo.id)}
                        className="flex items-center space-x-1 text-xs font-bold text-[#666] hover:text-[#FF6B8B] bg-white border border-[#FFD1DC] hover:bg-[#FFF0F3] px-3.5 py-1 rounded-full transition-colors"
                      >
                        <RotateCw className="w-3 h-3 text-[#FF6B8B]" />
                        <span>Read Samar's Note</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* BACK OF POLAROID (Personal Handwritten Note) */}
                <div className="absolute inset-0 backface-hidden rotate-y-180 bg-[#FFF9E6] p-6 rounded-[28px] shadow-md border-2 border-[#FFE082] flex flex-col justify-between">
                  {/* Top stamp */}
                  <div className="flex items-center justify-between border-b border-[#FFE082] pb-2">
                    <span className="text-[10px] font-mono uppercase text-[#D97706] font-bold tracking-wider">
                      Private Note from Samar
                    </span>
                    <span className="text-sm">{photo.sticker || '💌'}</span>
                  </div>

                  {/* Personal note content */}
                  <div className="my-auto py-2">
                    <p className="font-handwriting text-[#333] text-2xl leading-relaxed">
                      "{photo.personalNote}"
                    </p>

                    {photo.quote && (
                      <p className="mt-3 text-xs font-serif italic text-[#FF6B8B] bg-white p-2.5 rounded-xl border border-[#FFD1DC] shadow-2xs">
                        {photo.quote}
                      </p>
                    )}
                  </div>

                  {/* Back Footer */}
                  <div className="pt-2 border-t border-[#FFE082] flex items-center justify-between">
                    <span className="text-[10px] text-[#888] font-medium">
                      📍 {photo.location}
                    </span>

                    <button
                      onClick={() => toggleFlip(photo.id)}
                      className="flex items-center space-x-1 text-xs font-bold text-white bg-[#FF6B8B] hover:bg-[#ff5277] px-3.5 py-1 rounded-full transition-colors shadow-xs"
                    >
                      <RotateCw className="w-3 h-3" />
                      <span>Back to Photo</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
