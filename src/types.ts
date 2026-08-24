export interface MemoryPhoto {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  timeTag?: string;
  location: string;
  category: 'romantic' | 'goofy' | 'cozy' | 'promise';
  description: string;
  personalNote: string;
  sticker?: string;
  quote?: string;
  customImageDataUrl?: string; // If user uploads their own file
  artTheme: 'hands_white' | 'insta_post' | 'shades_bw' | 'angles' | 'lipstick_palm' | 'park_sunny' | 'funny_faces' | 'cafe_sunset' | 'crescent_arch' | 'emerald_ring' | 'white_sneakers';
  likesCount: number;
}

export interface ApologyStatement {
  id: string;
  category: 'apology' | 'promise' | 'memory' | 'gratitude';
  title: string;
  statement: string;
  friendlyExplanation: string;
  emoji: string;
  badge: string;
}

export interface LoveCoupon {
  id: string;
  title: string;
  description: string;
  iconName: string;
  code: string;
  isRedeemed: boolean;
  redeemedDate?: string;
  colorBg: string;
  perk: string;
}

export interface CoupleMessage {
  id: string;
  sender: string;
  message: string;
  timestamp: string;
  moodEmoji: string;
  color: string;
}

export interface SongTrack {
  id: string;
  title: string;
  artist: string;
  lyrics: string;
  tempo: 'slow' | 'dreamy' | 'sweet';
}
