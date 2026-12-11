import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Check, Sparkles } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { MOCK_MARKETPLACE } from '../data/mockData';

export const InventoryPage: React.FC = () => {
  const { user, equipItem } = useGame();

  const ownedItems = MOCK_MARKETPLACE.filter(item => user?.inventory.includes(item.id));

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-8 relative z-10">
      <div className="space-y-2">
        <h1 className="text-3xl font-cyber font-black text-white tracking-wider uppercase">
          CADET INVENTORY
        </h1>
        <p className="text-xs text-slate-400">
          Equip and manage your cosmetic skins, avatar frames, custom themes, and companion pets.
        </p>
      </div>

      {ownedItems.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ownedItems.map((item) => {
            const isEquipped = user?.equippedOutfit === item.id || user?.equippedBadge === item.id || user?.equippedTheme === item.id;

            return (
              <div
                key={item.id}
                className="p-5 rounded-3xl bg-[#0B1026]/90 border border-slate-800 hover:border-cyan-400/60 transition-all flex flex-col justify-between shadow-xl"
              >
                <div className="space-y-3">
                  <div className="h-32 rounded-2xl bg-[#050510] border border-white/5 flex items-center justify-center">
                    <Sparkles className="w-8 h-8" style={{ color: item.color }} />
                  </div>
                  <div>
                    <span className="text-[10px] font-cyber text-slate-400 uppercase">{item.category}</span>
                    <h3 className="font-cyber font-bold text-base text-white">{item.name}</h3>
                    <p className="text-xs text-slate-400 mt-1">{item.description}</p>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-white/5">
                  {isEquipped ? (
                    <div className="w-full py-2 rounded-xl bg-emerald-950/80 border border-emerald-500 text-emerald-300 font-cyber font-bold text-xs uppercase text-center flex items-center justify-center gap-1">
                      <Check className="w-3.5 h-3.5" /> Equipped
                    </div>
                  ) : (
                    <button
                      onClick={() => equipItem(item.id, item.category)}
                      className="w-full py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 font-cyber font-bold text-xs uppercase transition-colors"
                    >
                      Equip Item
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="p-12 text-center text-xs text-slate-500 bg-[#0B1026] rounded-3xl border border-white/5">
          No cosmetics in inventory yet. Visit the Virtual Marketplace to unlock outfits with earned Edu Emeralds 💎!
        </div>
      )}
    </div>
  );
};
