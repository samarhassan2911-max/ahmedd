import React from 'react';
import { MemoryPhoto } from '../types';
import { X, Upload, RotateCcw, Check, Sparkles, Image as ImageIcon } from 'lucide-react';

interface MemoryCustomizerModalProps {
  photos: MemoryPhoto[];
  isOpen: boolean;
  onClose: () => void;
  onUpdatePhoto: (photoId: string, updatedFields: Partial<MemoryPhoto>) => void;
  onResetPhotos: () => void;
}

export const MemoryCustomizerModal: React.FC<MemoryCustomizerModalProps> = ({
  photos,
  isOpen,
  onClose,
  onUpdatePhoto,
  onResetPhotos
}) => {
  if (!isOpen) return null;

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

  const uploadedCount = photos.filter((p) => !!p.customImageDataUrl).length;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative bg-white border-2 border-[#FFD1DC] rounded-[36px] max-w-2xl w-full max-h-[85vh] overflow-hidden shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 border-b-2 border-[#FFD1DC]/60 flex items-center justify-between">
          <div>
            <h3 className="font-serif-title text-xl font-bold text-[#333]">
              Manage Your 11 Memory Photos
            </h3>
            <p className="text-xs text-[#666] mt-0.5 font-normal">
              Upload your raw camera JPEG files to replace each polaroid artwork, or reset anytime.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-[#888] hover:text-[#FF6B8B] rounded-full hover:bg-[#FFF0F3] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress status */}
        <div className="bg-[#FFF0F3] px-6 py-3 border-b-2 border-[#FFD1DC]/60 flex items-center justify-between text-xs text-[#FF6B8B]">
          <span className="font-bold flex items-center space-x-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#FFD93D] fill-[#FFD93D]" />
            <span>{uploadedCount} of {photos.length} real photos uploaded</span>
          </span>
          <button
            onClick={onResetPhotos}
            className="text-[11px] text-[#888] hover:text-[#FF6B8B] underline flex items-center space-x-1 font-bold"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset to default artworks</span>
          </button>
        </div>

        {/* List of 11 photos with individual uploaders */}
        <div className="p-6 overflow-y-auto space-y-3">
          {photos.map((photo, idx) => (
            <div
              key={photo.id}
              className="flex items-center justify-between p-3.5 rounded-2xl border-2 border-[#FFD1DC]/70 hover:border-[#FF6B8B] bg-[#FFF0F3]/30 hover:bg-white transition-all"
            >
              <div className="flex items-center space-x-3">
                <div className="w-11 h-11 rounded-xl bg-white border border-[#FFD1DC] overflow-hidden flex items-center justify-center text-xs font-mono font-bold text-[#FF6B8B]">
                  {photo.customImageDataUrl ? (
                    <img
                      src={photo.customImageDataUrl}
                      alt={photo.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span>#{idx + 1}</span>
                  )}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#333] line-clamp-1">
                    {photo.title}
                  </h4>
                  <p className="text-[11px] text-[#666]">
                    {photo.subtitle} • {photo.timeTag || photo.date}
                  </p>
                </div>
              </div>

              <div>
                <label className="flex items-center space-x-1 px-3.5 py-1.5 bg-white border-2 border-[#FFD1DC] hover:border-[#FF6B8B] hover:bg-[#FFF0F3] text-[#FF6B8B] rounded-full text-xs font-bold cursor-pointer transition-colors shadow-2xs">
                  <Upload className="w-3.5 h-3.5" />
                  <span>{photo.customImageDataUrl ? 'Replace Photo' : 'Upload File'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handleFileUpload(e, photo.id)}
                  />
                </label>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="p-4 border-t-2 border-[#FFD1DC]/60 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-[#FF6B8B] hover:bg-[#ff5277] text-white text-xs font-bold rounded-full shadow-md shadow-[#FF6B8B]/20 transition-all hover:scale-105"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
