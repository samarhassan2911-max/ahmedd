import React from 'react';
import { MemoryPhoto } from '../types';
import { PhotoArtVisual } from './PhotoArtVisual';
import { X, ChevronLeft, ChevronRight, Heart, Upload, Sparkles, MapPin, Calendar } from 'lucide-react';
import confetti from 'canvas-confetti';

interface PhotoLightboxProps {
  photo: MemoryPhoto | null;
  photos: MemoryPhoto[];
  onClose: () => void;
  onSelectPhoto: (photo: MemoryPhoto) => void;
  onToggleLike: (photoId: string) => void;
  onUpdatePhoto: (photoId: string, updatedFields: Partial<MemoryPhoto>) => void;
}

export const PhotoLightbox: React.FC<PhotoLightboxProps> = ({
  photo,
  photos,
  onClose,
  onSelectPhoto,
  onToggleLike,
  onUpdatePhoto
}) => {
  if (!photo) return null;

  const currentIndex = photos.findIndex((p) => p.id === photo.id);
  const prevPhoto = photos[(currentIndex - 1 + photos.length) % photos.length];
  const nextPhoto = photos[(currentIndex + 1) % photos.length];

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleLike(photo.id);
    confetti({
      particleCount: 20,
      spread: 50,
      origin: { x: 0.5, y: 0.5 },
      colors: ['#fda4af', '#f43f5e', '#fb7185']
    });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          onUpdatePhoto(photo.id, {
            customImageDataUrl: event.target.result as string
          });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative bg-white border-2 border-[#FFD1DC] rounded-[36px] max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl flex flex-col md:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2.5 bg-black/50 hover:bg-black/80 text-white rounded-full transition-colors backdrop-blur-xs"
          title="Close"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left / Top Visual Stage */}
        <div className="relative md:w-3/5 h-72 sm:h-96 md:h-auto bg-[#1A1A1A] flex items-center justify-center overflow-hidden">
          <PhotoArtVisual photo={photo} className="h-full w-full" />

          {/* Prev/Next arrows on photo */}
          <button
            onClick={() => onSelectPhoto(prevPhoto)}
            className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 bg-black/40 hover:bg-[#FF6B8B] text-white rounded-full backdrop-blur-xs transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => onSelectPhoto(nextPhoto)}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 bg-black/40 hover:bg-[#FF6B8B] text-white rounded-full backdrop-blur-xs transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Upload original file replacement prompt */}
          <label className="absolute bottom-4 right-4 bg-black/60 hover:bg-[#FF6B8B] text-white text-xs font-bold px-3.5 py-2 rounded-full backdrop-blur-md cursor-pointer flex items-center space-x-1.5 border border-white/20 transition-all shadow-md">
            <Upload className="w-3.5 h-3.5" />
            <span>Upload Real JPEG</span>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileUpload}
            />
          </label>
        </div>

        {/* Right / Bottom Details & Samar's Note */}
        <div className="md:w-2/5 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto max-h-[50vh] md:max-h-none bg-white">
          <div>
            {/* Header info */}
            <div className="flex items-center justify-between text-xs text-[#888] mb-2 font-medium">
              <span className="flex items-center space-x-1">
                <Calendar className="w-3.5 h-3.5 text-[#FF6B8B]" />
                <span>{photo.date}</span>
              </span>
              <span className="flex items-center space-x-1">
                <MapPin className="w-3.5 h-3.5 text-[#FF6B8B]" />
                <span>{photo.location}</span>
              </span>
            </div>

            <h3 className="font-serif-title text-xl sm:text-2xl font-bold text-[#333]">
              {photo.title}
            </h3>
            <p className="text-xs text-[#FF6B8B] font-bold mt-0.5">
              {photo.subtitle}
            </p>

            <p className="text-xs sm:text-sm text-[#666] font-normal mt-3 leading-relaxed">
              {photo.description}
            </p>

            {/* Handwritten Note Box */}
            <div className="mt-4 p-4 bg-[#FFF0F3] border-2 border-[#FFD1DC] rounded-[24px]">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#FF6B8B] font-bold block mb-1">
                Samar's Memory Note:
              </span>
              <p className="font-handwriting text-[#333] text-xl leading-snug">
                "{photo.personalNote}"
              </p>
            </div>

            {photo.quote && (
              <p className="mt-3 text-xs italic text-[#888] border-l-2 border-[#FFD1DC] pl-3">
                {photo.quote}
              </p>
            )}
          </div>

          {/* Footer with Like button & Photo Index */}
          <div className="mt-6 pt-4 border-t-2 border-[#FFD1DC]/60 flex items-center justify-between">
            <span className="text-xs text-[#888] font-mono font-medium">
              Memory {currentIndex + 1} of {photos.length}
            </span>

            <button
              onClick={handleLike}
              className="flex items-center space-x-1.5 px-4 py-2 bg-[#FFF0F3] hover:bg-[#FFE4E9] text-[#FF6B8B] border border-[#FFD1DC] font-bold rounded-full text-xs transition-colors cursor-pointer hover:scale-105"
            >
              <Heart className="w-4 h-4 fill-[#FF6B8B] text-[#FF6B8B]" />
              <span>{photo.likesCount} Hearts</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
