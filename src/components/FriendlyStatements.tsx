import React, { useState } from 'react';
import { ApologyStatement } from '../types';
import { Heart, Sparkles, Plus, CheckCircle2, Shield, Flame, Smile, Mail } from 'lucide-react';
import { sendNotificationToSamar, SAMAR_EMAIL } from '../utils/notification';
import confetti from 'canvas-confetti';

interface FriendlyStatementsProps {
  statements: ApologyStatement[];
  onAddStatement: (newStmt: Omit<ApologyStatement, 'id'>) => void;
}

export const FriendlyStatements: React.FC<FriendlyStatementsProps> = ({
  statements,
  onAddStatement
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [showAddForm, setShowAddForm] = useState<boolean>(false);
  const [likedStatements, setLikedStatements] = useState<Record<string, boolean>>({});
  const [statementToast, setStatementToast] = useState<string | null>(null);

  // Form state
  const [newTitle, setNewTitle] = useState('');
  const [newStatement, setNewStatement] = useState('');
  const [newExplanation, setNewExplanation] = useState('');
  const [newEmoji, setNewEmoji] = useState('🤍');
  const [newCategory, setNewCategory] = useState<'apology' | 'promise' | 'memory' | 'gratitude'>('promise');

  const toggleStatementLike = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setLikedStatements((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
    if (!likedStatements[id]) {
      confetti({
        particleCount: 15,
        spread: 50,
        origin: {
          x: e.clientX / window.innerWidth,
          y: e.clientY / window.innerHeight
        },
        colors: ['#fda4af', '#f43f5e', '#e11d48']
      });
    }
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newStatement.trim()) return;

    const categoryBadge = newCategory === 'apology' ? 'Apology' : newCategory === 'promise' ? 'Promise' : newCategory === 'gratitude' ? 'Gratitude' : 'Memory';

    onAddStatement({
      title: newTitle.trim(),
      statement: newStatement.trim(),
      friendlyExplanation: newExplanation.trim() || 'From my heart to yours.',
      emoji: newEmoji,
      category: newCategory,
      badge: categoryBadge
    });

    // Notify Samar
    sendNotificationToSamar({
      type: 'statement_added',
      senderName: 'Your Partner',
      subject: `✨ [New Statement/Promise] "${newTitle.trim()}"`,
      message: `A new statement was added to your Love Album:\n\n✨ Title: ${newTitle.trim()}\n💬 Statement: ${newStatement.trim()}\n💡 Meaning: ${newExplanation.trim() || 'No note'}\n🏷️ Category: ${categoryBadge}`,
      details: 'Added under Friendly Statements section.',
      moodEmoji: newEmoji
    });

    setStatementToast(`Promise added & sent to Samar (${SAMAR_EMAIL})!`);
    setTimeout(() => setStatementToast(null), 5000);

    setNewTitle('');
    setNewStatement('');
    setNewExplanation('');
    setShowAddForm(false);
  };

  const filteredStatements = statements.filter((s) => {
    if (activeCategory === 'all') return true;
    return s.category === activeCategory;
  });

  return (
    <section id="statements" className="py-12 px-4 max-w-5xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-8">
        <div className="inline-flex items-center space-x-2 bg-white text-[#FF6B8B] border-2 border-[#FFD1DC] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-2 shadow-xs">
          <Smile className="w-3.5 h-3.5" />
          <span>From My Heart to Yours</span>
        </div>
        <h2 className="font-serif-title text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#333]">
          Friendly Statements &amp; Sincere Words
        </h2>
        <p className="text-[#666] text-sm mt-2 font-normal">
          Clear, gentle, and honest thoughts on why I love you, why I'm sorry, and what I promise for our future together.
        </p>
      </div>

      {/* Filter tabs & Add Button */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: 'all', label: 'All Statements' },
            { id: 'apology', label: 'Sincere Apologies 🥺' },
            { id: 'gratitude', label: 'Gratitude & Love 🤍' },
            { id: 'promise', label: 'Promises 🤝' },
            { id: 'memory', label: 'Magic of Yesterday 📸' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveCategory(tab.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                activeCategory === tab.id
                  ? 'bg-[#FF6B8B] text-white shadow-md shadow-[#FF6B8B]/20 scale-105'
                  : 'bg-white border-2 border-[#FFD1DC] text-[#666] hover:bg-[#FFF0F3] hover:text-[#FF6B8B]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center space-x-1.5 px-4 py-2 bg-[#FF6B8B] hover:bg-[#ff5277] text-white rounded-full text-xs font-bold shadow-md shadow-[#FF6B8B]/20 transition-all hover:scale-105"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Your Own Statement</span>
        </button>
      </div>

      {statementToast && (
        <div className="max-w-md mx-auto mb-6 p-3.5 bg-[#E8F8F5] border-2 border-[#A7F3D0] rounded-2xl flex items-center justify-center space-x-2 text-xs font-bold text-emerald-800 animate-fade-in shadow-xs">
          <Mail className="w-4 h-4 text-emerald-600" />
          <span>{statementToast}</span>
        </div>
      )}

      {/* Optional Add Form */}
      {showAddForm && (
        <form
          onSubmit={handleCreate}
          className="mb-8 bg-white border-2 border-[#FFD1DC] p-6 rounded-[28px] shadow-md animate-fade-in"
        >
          <h3 className="font-serif-title text-base font-bold text-[#333] mb-3">
            Add a Friendly Statement or Promise
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-3">
            <div>
              <label className="text-[11px] font-bold text-[#666] uppercase tracking-wider block mb-1">
                Category
              </label>
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as any)}
                className="w-full text-xs bg-[#FFF0F3] border-2 border-[#FFD1DC] rounded-xl p-2 focus:border-[#FF6B8B] focus:outline-none font-medium text-[#333]"
              >
                <option value="apology">Apology 🥺</option>
                <option value="promise">Promise 🤝</option>
                <option value="gratitude">Gratitude 🤍</option>
                <option value="memory">Memory 📸</option>
              </select>
            </div>
            <div>
              <label className="text-[11px] font-bold text-[#666] uppercase tracking-wider block mb-1">
                Emoji Mood
              </label>
              <input
                type="text"
                value={newEmoji}
                onChange={(e) => setNewEmoji(e.target.value)}
                className="w-full text-xs bg-[#FFF0F3] border-2 border-[#FFD1DC] rounded-xl p-2 focus:border-[#FF6B8B] focus:outline-none font-medium text-[#333]"
                placeholder="🤍, ✨, 🥺, 🌸"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-[#666] uppercase tracking-wider block mb-1">
                Statement Title
              </label>
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="w-full text-xs bg-[#FFF0F3] border-2 border-[#FFD1DC] rounded-xl p-2 focus:border-[#FF6B8B] focus:outline-none font-medium text-[#333]"
                placeholder="e.g. You always make me laugh"
                required
              />
            </div>
          </div>

          <div className="mb-3">
            <label className="text-[11px] font-bold text-[#666] uppercase tracking-wider block mb-1">
              Main Friendly Statement
            </label>
            <input
              type="text"
              value={newStatement}
              onChange={(e) => setNewStatement(e.target.value)}
              className="w-full text-xs bg-[#FFF0F3] border-2 border-[#FFD1DC] rounded-xl p-2 focus:border-[#FF6B8B] focus:outline-none font-medium text-[#333]"
              placeholder="e.g. I promise to always listen with an open heart before getting defensive."
              required
            />
          </div>

          <div className="mb-4">
            <label className="text-[11px] font-bold text-[#666] uppercase tracking-wider block mb-1">
              Little Sweet Detail / Reason
            </label>
            <textarea
              value={newExplanation}
              onChange={(e) => setNewExplanation(e.target.value)}
              className="w-full text-xs bg-[#FFF0F3] border-2 border-[#FFD1DC] rounded-xl p-2 focus:border-[#FF6B8B] focus:outline-none h-16 font-medium text-[#333]"
              placeholder="e.g. Because your peace of mind matters more to me than winning any petty point."
            />
          </div>

          <div className="flex justify-end space-x-2">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2 text-xs text-[#666] hover:bg-[#FFF0F3] rounded-full font-bold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-xs bg-[#FF6B8B] hover:bg-[#ff5277] text-white font-bold rounded-full shadow-md transition-all hover:scale-105"
            >
              Save Statement
            </button>
          </div>
        </form>
      )}

      {/* Statement Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredStatements.map((stmt) => {
          const isLiked = !!likedStatements[stmt.id];

          return (
            <div
              key={stmt.id}
              className="relative bg-white border-2 border-[#FFD1DC] hover:border-[#FF6B8B] rounded-[24px] p-5 shadow-xs hover:shadow-md transition-all group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <span className="text-xl p-2 bg-[#FFF0F3] border border-[#FFD1DC] rounded-2xl shadow-2xs">
                      {stmt.emoji}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#FFF9E6] text-[#D97706] border border-[#FFE082]">
                      {stmt.badge}
                    </span>
                  </div>

                  <button
                    onClick={(e) => toggleStatementLike(e, stmt.id)}
                    className={`p-2 rounded-full transition-all ${
                      isLiked
                        ? 'bg-[#FFF0F3] text-[#FF6B8B] scale-110'
                        : 'text-[#ccc] hover:text-[#FF6B8B] hover:bg-[#FFF0F3]'
                    }`}
                    title="Heart this statement"
                  >
                    <Heart className={`w-4 h-4 ${isLiked ? 'fill-[#FF6B8B]' : ''}`} />
                  </button>
                </div>

                <h3 className="font-serif-title font-bold text-[#333] text-base mb-1">
                  {stmt.title}
                </h3>

                <p className="text-[#333] text-sm font-semibold leading-snug mb-2">
                  "{stmt.statement}"
                </p>

                <p className="text-xs text-[#666] leading-relaxed bg-[#FFF0F3]/70 p-3 rounded-2xl border border-[#FFD1DC]/60 font-normal">
                  {stmt.friendlyExplanation}
                </p>
              </div>

              <div className="mt-4 pt-2.5 border-t border-[#FFD1DC]/60 flex items-center justify-between text-[11px] text-[#FF6B8B] font-bold">
                <span className="flex items-center space-x-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Sincere &amp; Spoken from Love</span>
                </span>
                <span className="font-handwriting text-[#888] text-lg">Samar 🦋</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
