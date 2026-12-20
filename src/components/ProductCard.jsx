import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Check, CupSoda } from 'lucide-react';

export default function ProductCard({ item, brandName, quantityInCart, onAddToCart }) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="group relative flex-shrink-0 w-[220px] sm:w-[245px] snap-start rounded-2xl bg-white/[0.04] border border-white/10 hover:border-white/25 p-3.5 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_14px_34px_rgba(0,0,0,0.45)]"
    >
      {/* Tinted Product Image Area with Cinematic Floating & Splash Elements */}
      <div
        className="relative h-44 w-full rounded-xl overflow-hidden flex items-center justify-center mb-3.5"
        style={{
          background: `radial-gradient(circle at 50% 45%, ${item.accentColor}38 0%, transparent 78%)`,
          border: `1px solid ${item.accentColor}2e`,
        }}
      >
        {/* Subtle Animated Surrounding Ice / Splash / Flavour Particles */}
        <motion.span
          animate={{ y: [-4, 4, -4], rotate: [0, 12, 0] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute top-4 right-4 w-3 h-3 rounded-sm border border-white/30 bg-white/10 backdrop-blur-sm"
        />
        <motion.span
          animate={{ y: [4, -4, 4], scale: [1, 1.15, 1] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute bottom-4 left-4 w-2.5 h-2.5 rounded-full opacity-60"
          style={{ backgroundColor: item.accentColor }}
        />
        <motion.span
          animate={{ x: [-3, 3, -3], y: [3, -3, 3] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute bottom-5 right-5 w-4 h-4 rounded-full border opacity-40"
          style={{ borderColor: item.accentColor }}
        />

        {item.badge && (
          <span
            className="absolute top-2.5 left-2.5 z-10 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md"
            style={{ backgroundColor: `${item.accentColor}40`, border: `1px solid ${item.accentColor}66` }}
          >
            {item.badge}
          </span>
        )}

        {!imgError ? (
          <motion.img
            src={item.image}
            alt={item.name}
            onError={() => setImgError(true)}
            animate={{ y: [-3, 3, -3] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className={`relative z-[1] h-36 w-36 object-contain group-hover:scale-110 group-hover:-rotate-2 transition-transform duration-300 ${
              item.image.includes('-Photoroom')
                ? 'mix-blend-normal drop-shadow-[0_14px_20px_rgba(0,0,0,0.5)]'
                : 'mix-blend-lighten rounded-lg'
            }`}
          />
        ) : (
          <div className="flex flex-col items-center justify-center text-center px-3">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center mb-2 shadow-lg group-hover:scale-110 transition-transform duration-300"
              style={{
                backgroundColor: `${item.accentColor}22`,
                border: `1px solid ${item.accentColor}55`,
              }}
            >
              <CupSoda className="w-8 h-8" style={{ color: item.accentColor }} />
            </div>
            <span className="text-[10px] font-semibold uppercase tracking-widest text-white/45">
              {brandName}
            </span>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="flex flex-col flex-1 justify-between gap-3">
        <div>
          <h4 className="font-display text-base font-bold text-white leading-snug line-clamp-2">
            {item.name}
          </h4>
          {item.description && (
            <p className="text-[11px] text-white/55 mt-1 line-clamp-2 leading-relaxed">
              {item.description}
            </p>
          )}
          <p className="text-xs text-white/50 mt-0.5">{item.volume}</p>
        </div>

        {/* Price + Add Button */}
        <div className="flex items-center justify-between pt-2 border-t border-white/10">
          <div className="font-display text-lg font-extrabold text-white">
            {item.price > 0 ? (
              <>
                <span className="text-emerald-400 mr-0.5">₹</span>
                {item.price}
              </>
            ) : (
              <span className="text-xs font-semibold text-amber-400/90 uppercase tracking-wider">
                Price TBD
              </span>
            )}
          </div>

          <button
            onClick={() => onAddToCart({ ...item, brand: brandName })}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
              quantityInCart > 0
                ? 'bg-emerald-500 text-[#061310] shadow-[0_0_16px_rgba(16,185,129,0.4)]'
                : 'bg-white/10 hover:bg-emerald-500 text-white hover:text-[#061310]'
            }`}
          >
            {quantityInCart > 0 ? (
              <>
                <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>Added ({quantityInCart})</span>
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>Add</span>
              </>
            )}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
