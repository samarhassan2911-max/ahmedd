import React, { useState, useEffect } from 'react';
import {
  Music,
  Volume2,
  VolumeX,
  Play,
  Pause,
  Sparkles,
  Heart,
  Upload,
  RotateCcw,
  ChevronUp,
  ChevronDown,
  Disc3
} from 'lucide-react';
import { ahoAashMusicPlayer, AHO_AASH_LYRICS, SongLyricLine } from '../utils/audioSynth';

export const AhoAashPlayerWidget: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const [isExpanded, setIsExpanded] = useState(true);
  const [currentLyric, setCurrentLyric] = useState<SongLyricLine>(AHO_AASH_LYRICS[0]);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [customAudioFile, setCustomAudioFile] = useState<string | null>(ahoAashMusicPlayer.getCustomAudioUrl());

  useEffect(() => {
    // Listen to playback state changes
    ahoAashMusicPlayer.onStateChange((playing) => {
      setIsPlaying(playing);
    });

    // Listen to synced lyrics updates
    ahoAashMusicPlayer.onLyricChange((lyric) => {
      setCurrentLyric(lyric);
    });

    return () => {
      ahoAashMusicPlayer.onStateChange(() => {});
      ahoAashMusicPlayer.onLyricChange(() => {});
    };
  }, []);

  const handleTogglePlay = () => {
    const nextState = ahoAashMusicPlayer.toggle();
    setIsPlaying(nextState);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (val > 0) setIsMuted(false);
    ahoAashMusicPlayer.setVolume(val);
  };

  const handleToggleMute = () => {
    if (isMuted) {
      setIsMuted(false);
      ahoAashMusicPlayer.setVolume(volume || 0.5);
    } else {
      setIsMuted(true);
      ahoAashMusicPlayer.setVolume(0);
    }
  };

  const handleAudioFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      setCustomAudioFile(dataUrl);
      ahoAashMusicPlayer.setCustomAudioUrl(dataUrl);
      setShowUploadModal(false);
    };
    reader.readAsDataURL(file);
  };

  const handleResetToSynth = () => {
    setCustomAudioFile(null);
    ahoAashMusicPlayer.setCustomAudioUrl(null);
    setShowUploadModal(false);
  };

  return (
    <>
      {/* Floating Music Player Pill / Bar */}
      <div className="fixed bottom-6 left-6 z-40 max-w-sm sm:max-w-md w-[calc(100vw-3rem)] sm:w-auto animate-fade-in font-sans">
        <div className="bg-white/95 backdrop-blur-md border-2 border-[#FFD1DC] rounded-[28px] shadow-2xl p-3 sm:p-4 transition-all duration-300">
          
          {/* Header Row: Song Title & Mini Controls */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center space-x-2.5 overflow-hidden">
              {/* Spinning Disc / Music Icon */}
              <button
                onClick={handleTogglePlay}
                className={`w-10 h-10 rounded-full flex items-center justify-center text-white transition-all shadow-md shrink-0 cursor-pointer ${
                  isPlaying
                    ? 'bg-[#FF6B8B] shadow-[#FF6B8B]/40 animate-spin-slow'
                    : 'bg-[#FFD1DC] hover:bg-[#FF6B8B] text-[#FF6B8B] hover:text-white'
                }`}
                title={isPlaying ? "Pause Music" : "Play 'أهو عاش ولا كان'"}
              >
                {isPlaying ? (
                  <Pause className="w-5 h-5 fill-current" />
                ) : (
                  <Play className="w-5 h-5 fill-current ml-0.5" />
                )}
              </button>

              <div className="overflow-hidden cursor-pointer" onClick={() => setIsExpanded(!isExpanded)}>
                <div className="flex items-center space-x-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF6B8B] bg-[#FFF0F3] px-2 py-0.5 rounded-full border border-[#FFD1DC]">
                    Background Music 🎵
                  </span>
                  {isPlaying && (
                    <span className="flex space-x-0.5 items-end h-3">
                      <span className="w-0.5 h-3 bg-[#FF6B8B] animate-pulse"></span>
                      <span className="w-0.5 h-2 bg-[#FFD93D] animate-pulse delay-75"></span>
                      <span className="w-0.5 h-3 bg-[#BDE0FE] animate-pulse delay-150"></span>
                    </span>
                  )}
                </div>
                <h4 className="text-xs sm:text-sm font-bold text-[#333] truncate mt-0.5 font-serif-title">
                  أهو عاش ولا كان اللي يبكيك 🎶
                </h4>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex items-center space-x-1 shrink-0">
              <button
                onClick={() => setShowUploadModal(true)}
                className="p-1.5 text-[#888] hover:text-[#FF6B8B] rounded-full hover:bg-[#FFF0F3] transition-colors"
                title="Audio settings / upload original song file"
              >
                <Upload className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={handleToggleMute}
                className="p-1.5 text-[#888] hover:text-[#FF6B8B] rounded-full hover:bg-[#FFF0F3] transition-colors"
                title={isMuted ? "Unmute" : "Mute"}
              >
                {isMuted ? <VolumeX className="w-4 h-4 text-rose-500" /> : <Volume2 className="w-4 h-4" />}
              </button>

              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="p-1 text-[#888] hover:text-[#333] rounded-full hover:bg-stone-100 transition-colors"
              >
                {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Expanded View: Lyrics & Volume */}
          {isExpanded && (
            <div className="mt-3 pt-3 border-t border-[#FFD1DC]/60 space-y-2.5 animate-fade-in">
              {/* Karaoke Live Lyrics Display */}
              <div className="bg-[#FFF0F3] border border-[#FFD1DC] rounded-2xl p-2.5 sm:p-3 text-center relative overflow-hidden">
                <div className="absolute top-1 right-2 opacity-15 pointer-events-none">
                  <Disc3 className="w-8 h-8 text-[#FF6B8B]" />
                </div>
                <p className="text-xs sm:text-sm font-bold text-[#FF6B8B] leading-snug font-serif-title">
                  "{currentLyric.arabic}"
                </p>
                <p className="text-[11px] text-[#666] italic mt-1 leading-tight">
                  "{currentLyric.english}"
                </p>
              </div>

              {/* Volume Slider & Play Status */}
              <div className="flex items-center justify-between text-xs text-[#666] gap-3">
                <div className="flex items-center space-x-1.5 flex-1">
                  <span className="text-[10px] font-bold text-[#888]">Vol</span>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={isMuted ? 0 : volume}
                    onChange={handleVolumeChange}
                    className="w-full accent-[#FF6B8B] h-1.5 bg-[#FFD1DC] rounded-lg cursor-pointer"
                  />
                </div>

                <button
                  onClick={handleTogglePlay}
                  className="px-3 py-1 bg-[#FF6B8B] hover:bg-[#ff5277] text-white text-[11px] font-bold rounded-full shadow-xs transition-transform hover:scale-105 cursor-pointer"
                >
                  {isPlaying ? 'Pause' : 'Play Song 🎶'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Audio File Customizer Modal */}
      {showUploadModal && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setShowUploadModal(false)}
        >
          <div
            className="relative bg-white border-2 border-[#FFD1DC] rounded-[32px] max-w-md w-full p-6 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-center mb-4">
              <div className="w-12 h-12 rounded-full bg-[#FFF0F3] border-2 border-[#FFD1DC] flex items-center justify-center mx-auto text-[#FF6B8B] mb-2">
                <Music className="w-6 h-6 animate-pulse" />
              </div>
              <h3 className="font-serif-title text-xl font-bold text-[#333]">
                Background Music Settings
              </h3>
              <p className="text-xs text-[#666] mt-1">
                "أهو عاش ولا كان اللي يبكيك" is set as the background romantic anthem.
              </p>
            </div>

            <div className="space-y-4 text-xs">
              <div className="p-3 bg-[#FFF0F3] rounded-2xl border border-[#FFD1DC]">
                <p className="font-bold text-[#FF6B8B] mb-1 flex items-center space-x-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Current Mode: {customAudioFile ? 'Custom Audio Track' : 'Acoustic Melody Synthesizer'}</span>
                </p>
                <p className="text-[#666] leading-relaxed">
                  Plays the melodic sequence of <em>"العين تسبق الكلام... أهو عاش ولا كان"</em> with synchronized karaoke lyrics.
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#333] mb-1">
                  Optional: Upload MP3 / Audio File of the Song
                </label>
                <label className="flex items-center justify-center space-x-2 w-full py-3 px-4 bg-white border-2 border-dashed border-[#FFD1DC] hover:border-[#FF6B8B] hover:bg-[#FFF0F3] text-[#FF6B8B] rounded-2xl font-bold cursor-pointer transition-all">
                  <Upload className="w-4 h-4" />
                  <span>{customAudioFile ? 'Replace Audio File' : 'Select MP3 / Audio File'}</span>
                  <input
                    type="file"
                    accept="audio/*,video/*"
                    onChange={handleAudioFileUpload}
                    className="hidden"
                  />
                </label>
              </div>

              {customAudioFile && (
                <button
                  type="button"
                  onClick={handleResetToSynth}
                  className="w-full flex items-center justify-center space-x-1.5 py-2 text-stone-500 hover:text-rose-600 font-bold transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset to built-in acoustic synthesizer</span>
                </button>
              )}

              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => setShowUploadModal(false)}
                  className="px-6 py-2 bg-[#FF6B8B] text-white font-bold rounded-full shadow-md hover:bg-[#ff5277] transition-all hover:scale-105"
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
