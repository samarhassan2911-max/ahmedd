import React, { useState, useEffect } from 'react';
import {
  INITIAL_PHOTOS,
  APOLOGY_STATEMENTS,
  INITIAL_COUPONS,
  INITIAL_MESSAGES
} from './data/initialData';
import {
  MemoryPhoto,
  ApologyStatement,
  LoveCoupon,
  CoupleMessage
} from './types';
import { Navbar } from './components/Navbar';
import { HeroLetter } from './components/HeroLetter';
import { MemoryGallery } from './components/MemoryGallery';
import { FriendlyStatements } from './components/FriendlyStatements';
import { LoveCoupons } from './components/LoveCoupons';
import { ForgivenessMeter } from './components/ForgivenessMeter';
import { InteractiveBulletin } from './components/InteractiveBulletin';
import { PhotoLightbox } from './components/PhotoLightbox';
import { MemoryCustomizerModal } from './components/MemoryCustomizerModal';
import { ReplyToSamarModal } from './components/ReplyToSamarModal';
import { AhoAashPlayerWidget } from './components/AhoAashPlayerWidget';
import { Footer } from './components/Footer';
import { Mail } from 'lucide-react';

export default function App() {
  // 1. Partner Name
  const [partnerName, setPartnerName] = useState<string>(() => {
    return localStorage.getItem('couple_partner_name') || 'My Love';
  });

  // 2. Photos
  const [photos, setPhotos] = useState<MemoryPhoto[]>(() => {
    const saved = localStorage.getItem('couple_photos_v1');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return INITIAL_PHOTOS;
      }
    }
    return INITIAL_PHOTOS;
  });

  // 3. Statements
  const [statements, setStatements] = useState<ApologyStatement[]>(() => {
    const saved = localStorage.getItem('couple_statements_v1');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return APOLOGY_STATEMENTS;
      }
    }
    return APOLOGY_STATEMENTS;
  });

  // 4. Coupons
  const [coupons, setCoupons] = useState<LoveCoupon[]>(() => {
    const saved = localStorage.getItem('couple_coupons_v1');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return INITIAL_COUPONS;
      }
    }
    return INITIAL_COUPONS;
  });

  // 5. Messages
  const [messages, setMessages] = useState<CoupleMessage[]>(() => {
    const saved = localStorage.getItem('couple_messages_v1');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return INITIAL_MESSAGES;
      }
    }
    return INITIAL_MESSAGES;
  });

  // Modals state
  const [selectedPhoto, setSelectedPhoto] = useState<MemoryPhoto | null>(null);
  const [isPhotoManagerOpen, setIsPhotoManagerOpen] = useState(false);
  const [isReplyModalOpen, setIsReplyModalOpen] = useState(false);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('couple_partner_name', partnerName);
  }, [partnerName]);

  useEffect(() => {
    localStorage.setItem('couple_photos_v1', JSON.stringify(photos));
  }, [photos]);

  useEffect(() => {
    localStorage.setItem('couple_statements_v1', JSON.stringify(statements));
  }, [statements]);

  useEffect(() => {
    localStorage.setItem('couple_coupons_v1', JSON.stringify(coupons));
  }, [coupons]);

  useEffect(() => {
    localStorage.setItem('couple_messages_v1', JSON.stringify(messages));
  }, [messages]);

  // Handlers
  const handleToggleLike = (photoId: string) => {
    setPhotos((prev) =>
      prev.map((p) =>
        p.id === photoId ? { ...p, likesCount: p.likesCount + 1 } : p
      )
    );
    if (selectedPhoto && selectedPhoto.id === photoId) {
      setSelectedPhoto((prev) =>
        prev ? { ...prev, likesCount: prev.likesCount + 1 } : null
      );
    }
  };

  const handleUpdatePhoto = (
    photoId: string,
    updatedFields: Partial<MemoryPhoto>
  ) => {
    setPhotos((prev) =>
      prev.map((p) => (p.id === photoId ? { ...p, ...updatedFields } : p))
    );
    if (selectedPhoto && selectedPhoto.id === photoId) {
      setSelectedPhoto((prev) =>
        prev ? { ...prev, ...updatedFields } : null
      );
    }
  };

  const handleResetPhotos = () => {
    setPhotos(INITIAL_PHOTOS);
    localStorage.removeItem('couple_photos_v1');
  };

  const handleAddStatement = (newStmt: Omit<ApologyStatement, 'id'>) => {
    const created: ApologyStatement = {
      ...newStmt,
      id: `stmt-${Date.now()}`
    };
    setStatements((prev) => [created, ...prev]);
  };

  const handleRedeemCoupon = (couponId: string) => {
    setCoupons((prev) =>
      prev.map((c) =>
        c.id === couponId
          ? {
              ...c,
              isRedeemed: true,
              redeemedDate: 'Redeemed Today with Love ❤️'
            }
          : c
      )
    );
  };

  const handleAddCoupon = (newCoupon: Omit<LoveCoupon, 'id'>) => {
    const created: LoveCoupon = {
      ...newCoupon,
      id: `coupon-${Date.now()}`
    };
    setCoupons((prev) => [...prev, created]);
  };

  const handleAddMessage = (newMsg: Omit<CoupleMessage, 'id'>) => {
    const created: CoupleMessage = {
      ...newMsg,
      id: `msg-${Date.now()}`
    };
    setMessages((prev) => [created, ...prev]);
  };

  const handleDeleteMessage = (msgId: string) => {
    setMessages((prev) => prev.filter((m) => m.id !== msgId));
  };

  const handleReplyLogged = (msgText: string, emoji: string) => {
    handleAddMessage({
      sender: partnerName,
      message: msgText,
      timestamp: 'Just now (via email 💌)',
      moodEmoji: emoji,
      color: 'bg-[#FFF0F3] border-2 border-[#FFD1DC] text-[#333]'
    });
  };

  const totalLikes = photos.reduce((acc, p) => acc + p.likesCount, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF5F7] text-[#333333] font-sans selection:bg-[#FFD1DC] selection:text-[#FF6B8B]">
      {/* Top sticky Navigation */}
      <Navbar
        partnerName={partnerName}
        onUpdatePartnerName={setPartnerName}
        totalLikes={totalLikes}
        onOpenReplyModal={() => setIsReplyModalOpen(true)}
      />

      {/* Main Content Sections */}
      <main className="flex-1 space-y-4">
        {/* 1. Heartfelt Letter from Samar */}
        <HeroLetter
          partnerName={partnerName}
          onOpenReplyModal={() => setIsReplyModalOpen(true)}
        />

        {/* 2. The 11 Memory Moments from Yesterday & Before */}
        <MemoryGallery
          photos={photos}
          onToggleLike={handleToggleLike}
          onUpdatePhoto={handleUpdatePhoto}
          onOpenLightbox={(photo) => setSelectedPhoto(photo)}
        />

        {/* 3. Friendly Statements & Sincere Promises */}
        <FriendlyStatements
          statements={statements}
          onAddStatement={handleAddStatement}
        />

        {/* 4. Peace Offerings & Redeemable Coupons */}
        <LoveCoupons
          coupons={coupons}
          onRedeem={handleRedeemCoupon}
          onAddCoupon={handleAddCoupon}
        />

        {/* 5. Forgiveness Gauge & Peace Treaty */}
        <ForgivenessMeter partnerName={partnerName} />

        {/* 6. Leave a Note / Reply for Samar */}
        <InteractiveBulletin
          messages={messages}
          partnerName={partnerName}
          onAddMessage={handleAddMessage}
          onDeleteMessage={handleDeleteMessage}
        />
      </main>

      {/* Floating Background Music Player for "أهو عاش ولا كان" */}
      <AhoAashPlayerWidget />

      {/* Floating Action Button to Reply to Samar */}
      <div className="fixed bottom-6 right-6 z-30">
        <button
          onClick={() => setIsReplyModalOpen(true)}
          className="flex items-center space-x-2 px-5 py-3 bg-[#FF6B8B] hover:bg-[#ff5277] text-white rounded-full font-bold shadow-xl shadow-[#FF6B8B]/40 transition-all hover:scale-110 active:scale-95 cursor-pointer border-2 border-white"
          title="Send a message directly to Samar's email"
        >
          <Mail className="w-5 h-5 animate-bounce" />
          <span className="text-xs sm:text-sm">Reply to Samar 💌</span>
        </button>
      </div>

      {/* Direct Reply to Samar Modal */}
      <ReplyToSamarModal
        isOpen={isReplyModalOpen}
        onClose={() => setIsReplyModalOpen(false)}
        partnerName={partnerName}
        onMessageLogged={handleReplyLogged}
      />

      {/* Fullscreen Lightbox Modal */}
      <PhotoLightbox
        photo={selectedPhoto}
        photos={photos}
        onClose={() => setSelectedPhoto(null)}
        onSelectPhoto={(photo) => setSelectedPhoto(photo)}
        onToggleLike={handleToggleLike}
        onUpdatePhoto={handleUpdatePhoto}
      />

      {/* Photo Manager Modal */}
      <MemoryCustomizerModal
        photos={photos}
        isOpen={isPhotoManagerOpen}
        onClose={() => setIsPhotoManagerOpen(false)}
        onUpdatePhoto={handleUpdatePhoto}
        onResetPhotos={handleResetPhotos}
      />

      {/* Footer */}
      <Footer
        partnerName={partnerName}
        onOpenPhotoManager={() => setIsPhotoManagerOpen(true)}
      />
    </div>
  );
}
