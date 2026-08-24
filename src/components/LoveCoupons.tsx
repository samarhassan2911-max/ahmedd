import React, { useState } from 'react';
import { LoveCoupon } from '../types';
import {
  Ticket,
  Sparkles,
  Utensils,
  Award,
  Film,
  HeartHandshake,
  Coffee,
  Check,
  Plus,
  Mail
} from 'lucide-react';
import { sendNotificationToSamar, SAMAR_EMAIL } from '../utils/notification';
import confetti from 'canvas-confetti';

interface LoveCouponsProps {
  coupons: LoveCoupon[];
  onRedeem: (couponId: string) => void;
  onAddCoupon: (coupon: Omit<LoveCoupon, 'id'>) => void;
}

export const LoveCoupons: React.FC<LoveCouponsProps> = ({
  coupons,
  onRedeem,
  onAddCoupon
}) => {
  const [showNewCouponModal, setShowNewCouponModal] = useState(false);
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [perk, setPerk] = useState('');
  const [redeemedToast, setRedeemedToast] = useState<string | null>(null);

  const renderIcon = (name: string) => {
    switch (name) {
      case 'Utensils':
        return <Utensils className="w-5 h-5" />;
      case 'Award':
        return <Award className="w-5 h-5" />;
      case 'Film':
        return <Film className="w-5 h-5" />;
      case 'HeartHandshake':
        return <HeartHandshake className="w-5 h-5" />;
      case 'Coffee':
        return <Coffee className="w-5 h-5" />;
      default:
        return <Sparkles className="w-5 h-5" />;
    }
  };

  const handleRedeemClick = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    const targetedCoupon = coupons.find(c => c.id === id);
    onRedeem(id);

    // Send email notification to Samar
    if (targetedCoupon) {
      sendNotificationToSamar({
        type: 'coupon_redeemed',
        senderName: 'Your Partner',
        subject: `🎟️ [Coupon Claimed!] Your Partner redeemed: "${targetedCoupon.title}"`,
        message: `Your partner has just claimed the love coupon:\n\n🎫 Voucher: ${targetedCoupon.title}\n📜 Description: ${targetedCoupon.description}\n✨ Special Perk: ${targetedCoupon.perk}\n🔑 Voucher Code: ${targetedCoupon.code}`,
        details: `Redeemed on the interactive website.`,
        moodEmoji: '🎟️'
      });

      setRedeemedToast(`Claimed "${targetedCoupon.title}" & emailed Samar (${SAMAR_EMAIL})!`);
      setTimeout(() => setRedeemedToast(null), 5000);
    }

    confetti({
      particleCount: 35,
      spread: 60,
      origin: {
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight
      },
      colors: ['#FF6B8B', '#FFD93D', '#BDE0FE']
    });
  };

  const handleCreateCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !desc.trim()) return;

    const newCode = `SPECIAL-${Math.floor(1000 + Math.random() * 9000)}`;

    onAddCoupon({
      title: title.trim(),
      description: desc.trim(),
      perk: perk.trim() || 'Claimable anytime with love',
      iconName: 'Sparkles',
      code: newCode,
      isRedeemed: false,
      colorBg: 'from-rose-500/10 to-pink-500/10 border-rose-300'
    });

    // Notify Samar via email
    sendNotificationToSamar({
      type: 'custom_coupon',
      senderName: 'Your Partner',
      subject: `✨ [Custom Voucher Request] "${title.trim()}"`,
      message: `Your partner requested a new custom peace voucher:\n\n🎫 Title: ${title.trim()}\n📜 Description: ${desc.trim()}\n✨ Perk: ${perk.trim() || 'Claimable anytime'}\n🔑 Code: ${newCode}`,
      details: 'Custom peace voucher created on the website.',
      moodEmoji: '✨'
    });

    setRedeemedToast(`Custom coupon created & sent to Samar (${SAMAR_EMAIL})!`);
    setTimeout(() => setRedeemedToast(null), 5000);

    setTitle('');
    setDesc('');
    setPerk('');
    setShowNewCouponModal(false);
  };

  return (
    <section id="coupons" className="py-12 px-4 max-w-5xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-8">
        <div className="inline-flex items-center space-x-2 bg-white text-[#FF6B8B] border-2 border-[#FFD1DC] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-2 shadow-xs">
          <Ticket className="w-3.5 h-3.5" />
          <span>Peace Offerings &amp; Perks</span>
        </div>
        <h2 className="font-serif-title text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#333]">
          Redeemable Love Coupons
        </h2>
        <p className="text-[#666] text-sm mt-2 font-normal">
          Guaranteed peace offerings issued by Samar. Click "Redeem" to claim your voucher right now or save it for later!
        </p>
      </div>

      {redeemedToast && (
        <div className="max-w-md mx-auto mb-6 p-3.5 bg-[#E8F8F5] border-2 border-[#A7F3D0] rounded-2xl flex items-center justify-center space-x-2 text-xs font-bold text-emerald-800 animate-fade-in shadow-xs">
          <Mail className="w-4 h-4 text-emerald-600" />
          <span>{redeemedToast}</span>
        </div>
      )}

      <div className="flex justify-end mb-4">
        <button
          onClick={() => setShowNewCouponModal(true)}
          className="flex items-center space-x-1.5 px-4 py-2 bg-[#FF6B8B] hover:bg-[#ff5277] text-white rounded-full text-xs font-bold shadow-md shadow-[#FF6B8B]/20 transition-all hover:scale-105"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Request Custom Coupon</span>
        </button>
      </div>

      {/* Modal to add custom coupon */}
      {showNewCouponModal && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-[32px] p-6 sm:p-8 max-w-md w-full shadow-2xl border-2 border-[#FFD1DC] relative overflow-hidden">
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-[#FFD93D] rounded-full opacity-20 pointer-events-none"></div>
            
            <h3 className="font-serif-title text-xl font-bold text-[#333] mb-2 relative z-10">
              Create a Custom Love Voucher
            </h3>
            <p className="text-xs text-[#666] mb-4 relative z-10">
              What peace offering would you like Samar to honor?
            </p>

            <form onSubmit={handleCreateCoupon} className="space-y-3 relative z-10">
              <div>
                <label className="text-xs font-bold text-[#666] block mb-1">
                  Voucher Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Free Ice Cream Run at 1 AM 🍦"
                  className="w-full text-xs bg-[#FFF0F3] border-2 border-[#FFD1DC] rounded-xl p-2.5 focus:border-[#FF6B8B] focus:outline-none font-medium text-[#333]"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[#666] block mb-1">
                  Description
                </label>
                <textarea
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                  placeholder="e.g. Samar will drive or order whatever dessert flavor you want with zero delays."
                  className="w-full text-xs bg-[#FFF0F3] border-2 border-[#FFD1DC] rounded-xl p-2.5 focus:border-[#FF6B8B] focus:outline-none h-20 font-medium text-[#333]"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[#666] block mb-1">
                  Special Condition / Perk
                </label>
                <input
                  type="text"
                  value={perk}
                  onChange={(e) => setPerk(e.target.value)}
                  placeholder="e.g. Valid 24/7 with toppings included"
                  className="w-full text-xs bg-[#FFF0F3] border-2 border-[#FFD1DC] rounded-xl p-2.5 focus:border-[#FF6B8B] focus:outline-none font-medium text-[#333]"
                />
              </div>

              <div className="flex justify-end space-x-2 pt-3 border-t border-[#FFD1DC]/60">
                <button
                  type="button"
                  onClick={() => setShowNewCouponModal(false)}
                  className="px-4 py-2 text-xs text-[#666] hover:bg-[#FFF0F3] rounded-full font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs bg-[#FF6B8B] hover:bg-[#ff5277] text-white font-bold rounded-full shadow-md transition-all hover:scale-105"
                >
                  Issue Coupon
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Coupons Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {coupons.map((coupon) => {
          return (
            <div
              key={coupon.id}
              className="relative bg-white border-2 border-[#FFD1DC] rounded-[28px] p-6 shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col justify-between group hover:border-[#FF6B8B]"
            >
              {/* Ticket Cutout punch circles on sides */}
              <div className="absolute top-1/2 -left-3 -translate-y-1/2 w-6 h-6 bg-[#FFF5F7] border-r-2 border-[#FFD1DC] rounded-full"></div>
              <div className="absolute top-1/2 -right-3 -translate-y-1/2 w-6 h-6 bg-[#FFF5F7] border-l-2 border-[#FFD1DC] rounded-full"></div>

              {/* REDEEMED RUBBER STAMP OVERLAY */}
              {coupon.isRedeemed && (
                <div className="absolute inset-0 bg-[#333]/15 backdrop-blur-[1px] flex items-center justify-center pointer-events-none z-20">
                  <div className="border-4 border-[#FF6B8B] px-5 py-2 rounded-2xl rotate-[-12deg] shadow-lg bg-white animate-bounce">
                    <p className="text-sm font-black text-[#FF6B8B] tracking-widest uppercase font-mono">
                      CLAIMED WITH LOVE ♥
                    </p>
                    <p className="text-[10px] font-mono font-bold text-center text-[#333]">
                      {coupon.redeemedDate || 'Redeemed Today'}
                    </p>
                  </div>
                </div>
              )}

              <div>
                {/* Header */}
                <div className="flex items-center justify-between mb-2">
                  <div className="p-2.5 rounded-2xl bg-[#FFF0F3] border border-[#FFD1DC] shadow-2xs text-[#FF6B8B]">
                    {renderIcon(coupon.iconName)}
                  </div>
                  <span className="text-[10px] font-mono font-bold text-[#D97706] uppercase tracking-widest bg-[#FFF9E6] border border-[#FFE082] px-2.5 py-0.5 rounded-full">
                    {coupon.code}
                  </span>
                </div>

                <h3 className="font-serif-title font-bold text-[#333] text-base mb-1">
                  {coupon.title}
                </h3>
                <p className="text-xs text-[#666] font-normal leading-relaxed mb-3">
                  {coupon.description}
                </p>
              </div>

              {/* Footer */}
              <div className="pt-3 border-t-2 border-dashed border-[#FFD1DC]/80 flex items-center justify-between">
                <span className="text-[10px] text-[#888] font-medium max-w-[150px] truncate">
                  ✨ {coupon.perk}
                </span>

                {coupon.isRedeemed ? (
                  <span className="text-xs font-bold text-emerald-600 flex items-center space-x-1">
                    <Check className="w-3.5 h-3.5" />
                    <span>Redeemed</span>
                  </span>
                ) : (
                  <button
                    onClick={(e) => handleRedeemClick(e, coupon.id)}
                    className="px-4 py-1.5 bg-[#FF6B8B] hover:bg-[#ff5277] text-white rounded-full text-xs font-bold shadow-xs transition-transform active:scale-95 cursor-pointer hover:scale-105"
                  >
                    Redeem Now
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
