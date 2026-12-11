import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ShoppingBag, 
  Coins, 
  Sparkles, 
  Check, 
  Tag, 
  Award, 
  Palette, 
  Bot, 
  Circle,
  CheckCircle2
} from 'lucide-react';
import { useGame } from '../context/GameContext';
import { MOCK_MARKETPLACE } from '../data/mockData';
import { MarketplaceItem } from '../types';
import { sounds } from '../services/soundService';

export const MarketplacePage: React.FC = () => {
  const { user, buyMarketItem, equipItem } = useGame();
  const [filterCategory, setFilterCategory] = useState<string>('all');

  const categories = ['all', 'Outfit', 'Profile Frame', 'Pet', 'Theme'];

  const filteredItems = filterCategory === 'all'
    ? MOCK_MARKETPLACE
    : MOCK_MARKETPLACE.filter(item => item.category === filterCategory);

  const handleBuy = (item: MarketplaceItem) => {
    buyMarketItem(item.id, item.price);
  };

  const handleEquip = (item: MarketplaceItem) => {
    equipItem(item.id, item.category);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-8 relative z-10">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-950/60 border border-amber-500/40 text-amber-400 text-xs font-cyber">
            <ShoppingBag className="w-3.5 h-3.5" /> METAVERSE BAZAAR
          </div>
          <h1 className="text-3xl font-cyber font-black text-white tracking-wider uppercase mt-1">
            VIRTUAL MARKETPLACE
          </h1>
          <p className="text-xs text-slate-400">
            Equip your avatar with legendary skins, profile animated frames, and pixel pets using earned Edu Emeralds.
          </p>
        </div>

        {/* User Coins Display */}
        <div className="flex items-center gap-3">
          <div className="px-4 py-2 rounded-xl bg-emerald-950/40 border border-emerald-500/50 flex items-center gap-2 shadow-glow-emerald">
            <span className="text-lg animate-bounce">💎</span>
            <div>
              <div className="text-[10px] font-cyber text-slate-400 uppercase">Edu Emeralds Balance</div>
              <div className="font-cyber font-black text-lg text-emerald-300">{user?.nexCoins || 1250}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => { sounds.playClick(); setFilterCategory(cat); }}
            className={`px-4 py-2 rounded-xl text-xs font-cyber font-bold uppercase transition-all shrink-0 ${
              filterCategory === cat
                ? 'bg-amber-400 text-black shadow-glow-gold'
                : 'bg-[#0B1026] text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Item Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredItems.map((item) => {
          const isOwned = user?.inventory.includes(item.id);
          const isEquipped = user?.equippedOutfit === item.id || user?.equippedBadge === item.id || user?.equippedTheme === item.id;

          return (
            <motion.div
              key={item.id}
              whileHover={{ y: -6 }}
              className="rounded-3xl bg-[#0B1026]/90 border border-slate-800 hover:border-amber-400/60 p-5 flex flex-col justify-between transition-all group shadow-xl relative overflow-hidden"
            >
              <div className="space-y-4">
                {/* Visual Icon Header */}
                <div className="h-36 rounded-2xl bg-[#050510] border border-white/5 flex flex-col items-center justify-center relative overflow-hidden">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center border shadow-2xl transition-transform group-hover:scale-110"
                    style={{ borderColor: item.color, backgroundColor: `${item.color}15` }}
                  >
                    <Sparkles className="w-8 h-8" style={{ color: item.color }} />
                  </div>

                  <span
                    className="absolute top-2.5 right-2.5 text-[9px] font-cyber px-2 py-0.5 rounded-full border bg-black/60 uppercase"
                    style={{ color: item.color, borderColor: item.color }}
                  >
                    {item.rarity}
                  </span>
                </div>

                <div>
                  <div className="text-[10px] font-cyber text-slate-400 uppercase">{item.category}</div>
                  <h3 className="font-cyber font-bold text-base text-white group-hover:text-amber-300 transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 leading-snug">{item.description}</p>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-4 mt-4 border-t border-white/5 flex items-center justify-between">
                {!isOwned ? (
                  <button
                    onClick={() => handleBuy(item)}
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-500 hover:from-amber-300 hover:to-yellow-400 text-black font-cyber font-black text-xs uppercase tracking-wider shadow-glow-gold flex items-center justify-center gap-1.5 transition-all"
                  >
                    <Coins className="w-3.5 h-3.5" />
                    <span>Purchase ({item.price} Coins)</span>
                  </button>
                ) : isEquipped ? (
                  <div className="w-full py-2.5 rounded-xl bg-emerald-950/80 border border-emerald-500/60 text-emerald-300 font-cyber font-bold text-xs uppercase text-center flex items-center justify-center gap-1">
                    <Check className="w-3.5 h-3.5" /> EQUIPPED
                  </div>
                ) : (
                  <button
                    onClick={() => handleEquip(item)}
                    className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-cyan-500/40 font-cyber font-bold text-xs uppercase text-center transition-colors"
                  >
                    Equip Item
                  </button>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

    </div>
  );
};
