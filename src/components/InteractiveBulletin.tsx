import React, { useState } from 'react';
import { CoupleMessage } from '../types';
import { MessageSquare, Send, Sparkles, Pin, Trash2, Heart, Mail, CheckCircle2 } from 'lucide-react';
import { sendNotificationToSamar, SAMAR_EMAIL } from '../utils/notification';
import confetti from 'canvas-confetti';

interface InteractiveBulletinProps {
  messages: CoupleMessage[];
  partnerName: string;
  onAddMessage: (msg: Omit<CoupleMessage, 'id'>) => void;
  onDeleteMessage: (msgId: string) => void;
}

export const InteractiveBulletin: React.FC<InteractiveBulletinProps> = ({
  messages,
  partnerName,
  onAddMessage,
  onDeleteMessage
}) => {
  const [author, setAuthor] = useState<'Partner' | 'Samar'>('Partner');
  const [text, setText] = useState('');
  const [emoji, setEmoji] = useState('❤️');
  const [sentAlert, setSentAlert] = useState<string | null>(null);

  const stickyColors = [
    { name: 'Rose Blush', class: 'bg-[#FFF0F3] border-2 border-[#FFD1DC] text-[#333]' },
    { name: 'Sunbeam Warm', class: 'bg-[#FFF9E6] border-2 border-[#FFE082] text-[#333]' },
    { name: 'Mint Meadow', class: 'bg-[#E8F8F5] border-2 border-[#A7F3D0] text-[#333]' },
    { name: 'Sky Blue', class: 'bg-[#F0F7FF] border-2 border-[#BDE0FE] text-[#333]' }
  ];
  const [selectedColor, setSelectedColor] = useState(stickyColors[0].class);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;

    const senderTitle = author === 'Partner' ? partnerName : 'Samar 🦋';
    const messageContent = text.trim();

    onAddMessage({
      sender: senderTitle,
      message: messageContent,
      timestamp: 'Just now',
      moodEmoji: emoji,
      color: selectedColor
    });

    // Send email notification to Samar
    sendNotificationToSamar({
      type: 'bulletin_note',
      senderName: senderTitle,
      subject: `💌 [Bulletin Note ${emoji}] New note pinned by ${senderTitle}`,
      message: messageContent,
      details: `Pinned to the Love Bulletin board with sticky theme.`,
      moodEmoji: emoji
    });

    confetti({
      particleCount: 45,
      spread: 50,
      origin: { y: 0.7 },
      colors: ['#FF6B8B', '#FFD93D', '#BDE0FE']
    });

    setSentAlert(`Note pinned & sent to Samar (${SAMAR_EMAIL}) 💌`);
    setTimeout(() => setSentAlert(null), 5000);

    setText('');
  };

  return (
    <section id="notes-board" className="py-12 px-4 max-w-5xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-8">
        <div className="inline-flex items-center space-x-2 bg-white text-[#FF6B8B] border-2 border-[#FFD1DC] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-2 shadow-xs">
          <Pin className="w-3.5 h-3.5" />
          <span>Love Bulletin</span>
        </div>
        <h2 className="font-serif-title text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#333]">
          Leave a Note for Samar
        </h2>
        <p className="text-[#666] text-sm mt-1 font-normal">
          Type a cute reply, joke, or sweet thought to pin onto our couple board!
        </p>
      </div>

      {/* Input Note Creator */}
      <div className="bg-white border-2 border-[#FFD1DC] rounded-[32px] p-6 shadow-sm max-w-2xl mx-auto mb-8">
        <form onSubmit={handleSubmit}>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
            {/* Author switch */}
            <div className="flex items-center space-x-2 text-xs">
              <span className="font-bold text-[#666]">Posting as:</span>
              <button
                type="button"
                onClick={() => setAuthor('Partner')}
                className={`px-3.5 py-1.5 rounded-full font-bold transition-all ${
                  author === 'Partner'
                    ? 'bg-[#FF6B8B] text-white shadow-xs'
                    : 'bg-[#FFF0F3] text-[#666] border border-[#FFD1DC]'
                }`}
              >
                {partnerName}
              </button>
              <button
                type="button"
                onClick={() => setAuthor('Samar')}
                className={`px-3.5 py-1.5 rounded-full font-bold transition-all ${
                  author === 'Samar'
                    ? 'bg-[#FF6B8B] text-white shadow-xs'
                    : 'bg-[#FFF0F3] text-[#666] border border-[#FFD1DC]'
                }`}
              >
                Samar 🦋
              </button>
            </div>

            {/* Quick Emoji selection */}
            <div className="flex items-center space-x-1">
              {['❤️', '🥰', '🥺', '💋', '🤣', '☕', '🍕'].map((em) => (
                <button
                  type="button"
                  key={em}
                  onClick={() => setEmoji(em)}
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-sm transition-transform ${
                    emoji === em ? 'bg-[#FFF0F3] ring-2 ring-[#FF6B8B] scale-110' : 'hover:bg-[#FFF0F3]'
                  }`}
                >
                  {em}
                </button>
              ))}
            </div>
          </div>

          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={`Write a message back to ${author === 'Partner' ? 'Samar' : partnerName}... (e.g. 'I forgive you, let\'s go get that food now!')`}
            className="w-full text-xs sm:text-sm bg-[#FFF0F3] border-2 border-[#FFD1DC] rounded-2xl p-3.5 focus:border-[#FF6B8B] focus:outline-none h-20 mb-3 font-medium text-[#333]"
            required
          />

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#FFD1DC]/60">
            {/* Color swatches */}
            <div className="flex items-center space-x-2">
              <span className="text-[11px] text-[#888] font-bold">Sticky Color:</span>
              <div className="flex space-x-1.5">
                {stickyColors.map((c, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setSelectedColor(c.class)}
                    className={`w-5 h-5 rounded-full border ${c.class.split(' ')[0]} ${
                      selectedColor === c.class ? 'ring-2 ring-[#FF6B8B]' : 'border-stone-300'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <span className="text-[10px] text-[#888] font-mono flex items-center space-x-1">
                <Mail className="w-3 h-3 text-[#FF6B8B]" />
                <span className="hidden sm:inline">Emails Samar ({SAMAR_EMAIL})</span>
              </span>

              <button
                type="submit"
                className="flex items-center space-x-1.5 px-5 py-2 bg-[#FF6B8B] hover:bg-[#ff5277] text-white rounded-full text-xs font-bold shadow-md shadow-[#FF6B8B]/20 transition-all hover:scale-105"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Pin Note &amp; Notify</span>
              </button>
            </div>
          </div>
        </form>

        {sentAlert && (
          <div className="mt-3 p-3 bg-[#E8F8F5] border border-[#A7F3D0] rounded-xl flex items-center justify-between text-xs text-emerald-800 animate-fade-in">
            <span className="flex items-center space-x-1.5 font-bold">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>{sentAlert}</span>
            </span>
          </div>
        )}
      </div>

      {/* Pinned Sticky Notes Wall */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {messages.map((msg, index) => {
          const rotations = ['rotate-[-1.5deg]', 'rotate-[2deg]', 'rotate-[-2deg]', 'rotate-[1deg]'];
          const rot = rotations[index % rotations.length];

          return (
            <div
              key={msg.id}
              className={`relative ${msg.color} rounded-[26px] p-5 shadow-sm transform transition-all hover:scale-[1.03] ${rot} flex flex-col justify-between`}
            >
              {/* Pushpin at top center */}
              <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-5 h-5 bg-[#FF6B8B] rounded-full border-2 border-white shadow-xs"></div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold font-serif-title flex items-center space-x-1 text-[#333]">
                    <span>{msg.sender}</span>
                    <span className="text-base">{msg.moodEmoji}</span>
                  </span>
                  <span className="text-[10px] text-[#888] font-mono font-medium">
                    {msg.timestamp}
                  </span>
                </div>

                <p className="text-xs sm:text-sm font-normal text-[#4A4A4A] leading-relaxed whitespace-pre-wrap">
                  {msg.message}
                </p>
              </div>

              <div className="mt-4 pt-2.5 border-t border-stone-200/60 flex items-center justify-between text-[11px] text-[#888]">
                <span className="font-handwriting text-lg text-[#FF6B8B] font-bold">Forever &amp; Always</span>
                <button
                  onClick={() => onDeleteMessage(msg.id)}
                  className="opacity-50 hover:opacity-100 text-[#888] hover:text-red-500 p-1 transition-opacity"
                  title="Remove note"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
