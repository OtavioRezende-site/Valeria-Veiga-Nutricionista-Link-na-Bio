import { motion } from 'motion/react';
import { bioConfig } from '../config/bioConfig';

interface EbookCoverProps {
  size?: 'compact' | 'large';
}

export function EbookCover({ size = 'compact' }: EbookCoverProps) {
  const isLarge = size === 'large';

  return (
    <motion.div
      whileHover={{ y: -3, rotate: -1.5, scale: 1.03 }}
      transition={{ type: 'spring', stiffness: 320, damping: 22 }}
      className={`relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#D7E6CE] via-[#C9DBBF] to-[#B7CEA9] flex items-center justify-center shrink-0 select-none ${
        isLarge ? 'w-40 h-48 p-3.5' : 'w-[106px] h-[134px] sm:w-[116px] sm:h-[144px] p-2.5'
      }`}
      aria-hidden="true"
    >
      {/* Subtle botanical leaves silhouette in top right */}
      <svg
        viewBox="0 0 120 120"
        className="pointer-events-none absolute -top-2 -right-2 w-20 h-20 text-[#526B54]/25"
        fill="currentColor"
      >
        <path d="M98 8C80 12 67 27 65 44c16-2 31-15 33-36Z" />
        <path d="M114 34c-15 0-29 10-34 24 14 2 29-7 34-24Z" />
        <path d="M74 2c-12 9-18 24-15 38 11-7 18-22 15-38Z" opacity="0.65" />
        <path
          d="M112 6C88 26 70 46 56 72"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>

      {/* Soft ground shadow beneath hardcover book */}
      <div className="absolute bottom-2.5 inset-x-4 h-3 rounded-full bg-[#2E4232]/20 blur-md" />

      {/* Editorial Hardcover Book Mockup */}
      <div className="relative w-full h-full rounded-[6px] ebook-marble shadow-[0_8px_18px_-6px_rgba(39,56,43,0.32)] border border-white/80 overflow-hidden flex flex-col items-center justify-between py-2.5 px-2 text-center">
        {/* Book spine crease on left */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-[6px] bg-gradient-to-r from-[#27382B]/14 via-white/40 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 left-[6px] w-[1px] bg-[#27382B]/10" />

        {/* Subtle animated specular sheen */}
        <motion.div
          initial={{ x: '-140%' }}
          animate={{ x: '220%' }}
          transition={{
            repeat: Infinity,
            repeatDelay: 5.5,
            duration: 1.5,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="pointer-events-none absolute inset-y-0 w-10 bg-gradient-to-r from-transparent via-white/55 to-transparent -skew-x-12"
        />

        {/* Book Header Typography */}
        <div className="relative z-10 w-full pl-1">
          <p
            className={`font-display font-bold tracking-[0.06em] text-[#27382B] leading-[1.15] ${
              isLarge ? 'text-[10px]' : 'text-[7.5px]'
            }`}
          >
            {bioConfig.ebook.coverTitle}
          </p>
          <p
            className={`mt-0.5 font-medium tracking-[0.08em] text-[#667064] ${
              isLarge ? 'text-[6.5px]' : 'text-[5px]'
            }`}
          >
            {bioConfig.ebook.coverAuthor}
          </p>
        </div>

        {/* Minimalist Healthy Bowl Plate Illustration */}
        <div className={`relative z-10 flex items-center justify-center ${isLarge ? 'w-20 h-20' : 'w-12 h-12'}`}>
          <svg viewBox="0 0 80 80" className="w-full h-full drop-shadow-[0_3px_5px_rgba(39,56,43,0.18)]">
            {/* Ceramic Plate */}
            <circle cx="40" cy="40" r="33" fill="#FFFFFF" stroke="#E4E1D8" strokeWidth="1.5" />
            <circle cx="40" cy="40" r="26" fill="#FAF9F5" stroke="#EFECE3" strokeWidth="1" />
            {/* Fresh Greens */}
            <ellipse cx="32" cy="37" rx="11" ry="7" transform="rotate(-24 32 37)" fill="#6C9A5E" />
            <ellipse cx="46" cy="44" rx="10" ry="6.5" transform="rotate(18 46 44)" fill="#55824B" />
            <ellipse cx="44" cy="32" rx="8" ry="5" transform="rotate(-12 44 32)" fill="#89B472" />
            {/* Fresh Mango & Citrus Slices */}
            <rect x="27" y="42" width="10" height="8" rx="3" transform="rotate(14 32 46)" fill="#F3B63A" />
            <circle cx="49" cy="36" r="5" fill="#A6C85A" />
            <circle cx="49" cy="36" r="2.2" fill="#E8F2C6" />
            {/* Fresh Berries / Strawberries */}
            <circle cx="38" cy="41" r="5.2" fill="#D94F4F" />
            <circle cx="36.5" cy="39.5" r="1.2" fill="#F9B4B4" />
            <circle cx="45" cy="48" r="4" fill="#E26258" />
            {/* Mint Leaf Accent */}
            <path d="M39 27c4 1 6 5 4 9-4-1-6-5-4-9Z" fill="#3B6B3B" />
          </svg>
        </div>

        {/* Book Footer Edition */}
        <p
          className={`relative z-10 pl-1 font-medium tracking-[0.12em] text-[#6B7369] ${
            isLarge ? 'text-[6px]' : 'text-[4.8px]'
          }`}
        >
          {bioConfig.ebook.coverEdition}
        </p>
      </div>
    </motion.div>
  );
}
