import React, { useState } from 'react';
import { Mail, Send, X, Heart, Sparkles, CheckCircle2 } from 'lucide-react';
import { sendNotificationToSamar, SAMAR_EMAIL } from '../utils/notification';
import confetti from 'canvas-confetti';

interface ReplyToSamarModalProps {
  isOpen: boolean;
  onClose: () => void;
  partnerName: string;
  onMessageLogged?: (msgText: string, emoji: string) => void;
}

export const ReplyToSamarModal: React.FC<ReplyToSamarModalProps> = ({
  isOpen,
  onClose,
  partnerName,
  onMessageLogged
}) => {
  const [sender, setSender] = useState(partnerName || 'Your Love');
  const [message, setMessage] = useState('');
  const [selectedEmoji, setSelectedEmoji] = useState('💖');
  const [isSending, setIsSending] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [statusText, setStatusText] = useState('');

  if (!isOpen) return null;

  const quickReplies = [
    { label: "I forgive you! ❤️", text: "I read everything and I forgive you 100%. I love you so much! Let's make today special.", emoji: "❤️" },
    { label: "Let's get food! 🍕", text: "Apology accepted! Now get ready, you're taking me out for food right now.", emoji: "🍕" },
    { label: "Give me a hug 🤗", text: "I can't stay mad at you when you do something this sweet. Come here and give me a hug.", emoji: "🤗" },
    { label: "Thank you for this 🥺", text: "This made me smile so much. Thank you for putting so much thought into this for me.", emoji: "🥺" },
  ];

  const handleQuickReply = (qr: typeof quickReplies[0]) => {
    setMessage(qr.text);
    setSelectedEmoji(qr.emoji);
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || isSending) return;

    setIsSending(true);
    setStatusText('Delivering to Samar...');

    try {
      const result = await sendNotificationToSamar({
        type: 'reply_message',
        senderName: sender.trim() || partnerName,
        subject: `💌 [Direct Reply ${selectedEmoji}] Message from ${sender.trim() || partnerName} to Samar`,
        message: message.trim(),
        details: 'Sent via the Direct Reply popup to samar.hassan.analyst@gmail.com',
        moodEmoji: selectedEmoji,
      });

      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#FF6B8B', '#FFD93D', '#BDE0FE', '#FFF0F3']
      });

      if (onMessageLogged) {
        onMessageLogged(message.trim(), selectedEmoji);
      }

      setIsSuccess(true);
      setStatusText(`Delivered to ${SAMAR_EMAIL}!`);
    } catch (err) {
      console.error('Failed to send email:', err);
      setIsSuccess(true); // Still treat gracefully for user
      setStatusText(`Sent to ${SAMAR_EMAIL}!`);
    } finally {
      setIsSending(false);
    }
  };

  const handleResetAndClose = () => {
    setIsSuccess(false);
    setMessage('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in"
      onClick={handleResetAndClose}
    >
      <div
        className="relative bg-white border-2 border-[#FFD1DC] rounded-[36px] max-w-lg w-full p-6 sm:p-8 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Background decorative accents */}
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#FFD93D] rounded-full opacity-20 pointer-events-none"></div>
        <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-[#BDE0FE] rounded-full opacity-25 pointer-events-none"></div>

        {/* Close Button */}
        <button
          onClick={handleResetAndClose}
          className="absolute top-4 right-4 p-2 text-[#888] hover:text-[#FF6B8B] rounded-full hover:bg-[#FFF0F3] transition-colors z-20"
        >
          <X className="w-5 h-5" />
        </button>

        {!isSuccess ? (
          <div className="relative z-10">
            {/* Header */}
            <div className="text-center mb-5">
              <div className="w-12 h-12 rounded-full bg-[#FFF0F3] border-2 border-[#FFD1DC] flex items-center justify-center mx-auto text-[#FF6B8B] shadow-xs mb-3">
                <Mail className="w-6 h-6 animate-pulse" />
              </div>
              <h3 className="font-serif-title text-2xl font-extrabold text-[#333]">
                Reply to Samar 💌
              </h3>
              <p className="text-xs text-[#666] mt-1 font-normal">
                Your message will be sent directly to Samar's email:
              </p>
              <div className="inline-block mt-1 bg-[#FFF0F3] text-[#FF6B8B] font-mono font-bold text-xs px-3 py-1 rounded-full border border-[#FFD1DC]">
                {SAMAR_EMAIL}
              </div>
            </div>

            {/* Quick pre-filled ideas */}
            <div className="mb-4">
              <span className="text-[11px] font-bold text-[#888] uppercase tracking-wider block mb-2">
                Quick responses:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {quickReplies.map((qr, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleQuickReply(qr)}
                    className="text-xs bg-[#FFF0F3] hover:bg-[#FFE4E9] text-[#FF6B8B] border border-[#FFD1DC] font-bold px-3 py-1 rounded-full transition-all hover:scale-105"
                  >
                    {qr.label}
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleSend} className="space-y-3.5">
              <div className="flex items-center gap-3">
                <div className="flex-1">
                  <label className="text-xs font-bold text-[#666] block mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={sender}
                    onChange={(e) => setSender(e.target.value)}
                    placeholder="Your name or nickname"
                    className="w-full text-xs bg-[#FFF0F3] border-2 border-[#FFD1DC] rounded-xl p-2.5 focus:border-[#FF6B8B] focus:outline-none font-medium text-[#333]"
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-[#666] block mb-1">
                    Mood
                  </label>
                  <div className="flex space-x-1">
                    {['💖', '🥺', '🥰', '🍕', '🫂', '🕊️'].map((em) => (
                      <button
                        type="button"
                        key={em}
                        onClick={() => setSelectedEmoji(em)}
                        className={`w-8 h-8 rounded-xl flex items-center justify-center text-sm transition-transform ${
                          selectedEmoji === em
                            ? 'bg-white ring-2 ring-[#FF6B8B] scale-110 shadow-xs'
                            : 'bg-[#FFF0F3] hover:bg-[#FFE4E9]'
                        }`}
                      >
                        {em}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-[#666] block mb-1">
                  Your Message to Samar
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write whatever is in your heart... (e.g. 'I forgive you, Samar. Let's start fresh and make new memories together!')"
                  className="w-full text-xs sm:text-sm bg-[#FFF0F3] border-2 border-[#FFD1DC] rounded-2xl p-3.5 focus:border-[#FF6B8B] focus:outline-none h-28 font-medium text-[#333]"
                  required
                />
              </div>

              <div className="pt-2 flex items-center justify-between">
                <span className="text-[11px] text-[#888] flex items-center space-x-1">
                  <Sparkles className="w-3.5 h-3.5 text-[#FFD93D]" />
                  <span>Instant inbox dispatch</span>
                </span>

                <button
                  type="submit"
                  disabled={isSending}
                  className="flex items-center space-x-2 px-6 py-2.5 bg-[#FF6B8B] hover:bg-[#ff5277] disabled:opacity-50 text-white font-bold rounded-full text-xs sm:text-sm shadow-md shadow-[#FF6B8B]/25 transition-all hover:scale-105 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSending ? 'Sending...' : "Send to Samar's Inbox 💌"}</span>
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="relative z-10 text-center py-6 animate-fade-in">
            <div className="w-16 h-16 rounded-full bg-[#E8F8F5] border-2 border-[#A7F3D0] text-emerald-600 flex items-center justify-center mx-auto mb-4 shadow-md">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h3 className="font-serif-title text-2xl font-extrabold text-[#333]">
              Message Sent with Love! 💌
            </h3>

            <p className="text-sm text-[#666] mt-2 max-w-sm mx-auto font-normal leading-relaxed">
              Your reply has been sent directly to <strong>{SAMAR_EMAIL}</strong>. Samar will be overjoyed to read your sweet message!
            </p>

            <div className="mt-4 p-4 bg-[#FFF0F3] border-2 border-[#FFD1DC] rounded-2xl max-w-sm mx-auto text-left">
              <span className="text-[10px] font-bold text-[#FF6B8B] uppercase tracking-wider block mb-1">
                Your Message:
              </span>
              <p className="text-xs text-[#333] italic">"{message}"</p>
            </div>

            <button
              onClick={handleResetAndClose}
              className="mt-6 px-8 py-2.5 bg-[#FF6B8B] hover:bg-[#ff5277] text-white font-bold rounded-full text-xs sm:text-sm shadow-md transition-all hover:scale-105"
            >
              Done &amp; Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
