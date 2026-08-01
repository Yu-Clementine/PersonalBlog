/* Reusable French Rococo / Lace decorative elements */

import { motion } from "motion/react";

/** Lace border — horizontal scallop pattern */
export function LaceBorder({ className = "", variant = "tiffany" }: { className?: string; variant?: "tiffany" | "pink" | "mixed" }) {
  const colors = {
    tiffany: { main: "#81D8D0", sub: "#B3EBE5" },
    pink: { main: "#E8A0BF", sub: "#F2C6DE" },
    mixed: { main: "#E8A0BF", sub: "#81D8D0" },
  }[variant];
  return (
    <svg viewBox="0 0 400 16" fill="none" className={className} preserveAspectRatio="none">
      {/* Main lace scallop */}
      <path d="M0 8C10 8 10 2 20 2C30 2 30 8 40 8C50 8 50 14 60 14C70 14 70 8 80 8C90 8 90 2 100 2C110 2 110 8 120 8C130 8 130 14 140 14C150 14 150 8 160 8C170 8 170 2 180 2C190 2 190 8 200 8C210 8 210 14 220 14C230 14 230 8 240 8C250 8 250 2 260 2C270 2 270 8 280 8C290 8 290 14 300 14C310 14 310 8 320 8C330 8 330 2 340 2C350 2 350 8 360 8C370 8 370 14 380 14C390 14 390 8 400 8" stroke={colors.main} strokeWidth="1.2" opacity="0.35" />
      {/* Secondary fine detail */}
      <path d="M0 8C10 8 15 4 20 4C25 4 30 8 40 8C50 8 55 12 60 12C65 12 70 8 80 8C90 8 95 4 100 4C105 4 110 8 120 8C130 8 135 12 140 12C145 12 150 8 160 8C170 8 175 4 180 4C185 4 190 8 200 8C210 8 215 12 220 12C225 12 230 8 240 8C250 8 255 4 260 4C265 4 270 8 280 8C290 8 295 12 300 12C305 12 310 8 320 8C330 8 335 4 340 4C345 4 350 8 360 8C370 8 375 12 380 12C385 12 390 8 400 8" stroke={colors.sub} strokeWidth="0.8" opacity="0.2" />
      {/* Tiny dots at intersection */}
      {[20,60,100,140,180,220,260,300,340,380].map((x,i) => (
        <circle key={i} cx={x} cy={i%2===0 ? 3 : 13} r="1.2" fill={i%2===0 ? colors.main : colors.sub} opacity="0.3" />
      ))}
    </svg>
  );
}

/** Ornate corner flourish — Rococo scroll */
export function RococoCorner({ className = "", flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" className={className} style={flip ? { transform: "scaleX(-1)" } : undefined}>
      <path d="M4 76C4 76 4 40 20 24C36 8 56 8 56 24C56 40 36 44 28 36C20 28 28 16 40 16C52 16 60 28 52 40" stroke="#81D8D0" strokeWidth="1.5" strokeLinecap="round" opacity="0.25" />
      <path d="M12 76C12 76 12 48 24 36C36 24 48 28 44 40C40 52 28 48 28 40C28 32 36 28 44 32" stroke="#E8A0BF" strokeWidth="1" strokeLinecap="round" opacity="0.2" />
      <circle cx="52" cy="40" r="2" fill="#81D8D0" opacity="0.3" />
      <circle cx="4" cy="76" r="2.5" fill="#E8A0BF" opacity="0.3" />
    </svg>
  );
}

/** Decorative frame wrapper with lace-like border */
export function LaceFrame({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative ${className}`}>
      {/* Corner ornaments */}
      <RococoCorner className="absolute -top-3 -left-3 w-12 h-12 opacity-60" />
      <RococoCorner className="absolute -top-3 -right-3 w-12 h-12 opacity-60" flip />
      <RococoCorner className="absolute -bottom-3 -left-3 w-12 h-12 opacity-60 rotate-90" />
      <RococoCorner className="absolute -bottom-3 -right-3 w-12 h-12 opacity-60 -rotate-90" />
      {children}
    </div>
  );
}

/** Section divider with Rococo ornament */
export function RococoDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`}>
      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-tiffany/20 to-transparent" />
      <svg viewBox="0 0 60 20" fill="none" className="w-16 h-5 shrink-0">
        <path d="M0 10C8 10 8 4 16 4C24 4 24 10 30 10C36 10 36 16 44 16C52 16 52 10 60 10" stroke="#81D8D0" strokeWidth="1.2" opacity="0.4" />
        <circle cx="30" cy="10" r="2.5" fill="#E8A0BF" opacity="0.4" />
        <circle cx="16" cy="4" r="1.5" fill="#81D8D0" opacity="0.3" />
        <circle cx="44" cy="16" r="1.5" fill="#81D8D0" opacity="0.3" />
      </svg>
      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-rococo-pink/20 to-transparent" />
    </div>
  );
}

/** Small decorative fleur — a tiny accent */
export function Fleur({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M12 2C12 2 14 6 14 8C14 10 12 12 12 12C12 12 10 10 10 8C10 6 12 2 12 2Z" fill="#81D8D0" opacity="0.3" />
      <path d="M12 22C12 22 14 18 14 16C14 14 12 12 12 12C12 12 10 14 10 16C10 18 12 22 12 22Z" fill="#E8A0BF" opacity="0.3" />
      <path d="M2 12C2 12 6 10 8 10C10 10 12 12 12 12C12 12 10 14 8 14C6 14 2 12 2 12Z" fill="#81D8D0" opacity="0.25" />
      <path d="M22 12C22 12 18 10 16 10C14 10 12 12 12 12C12 12 14 14 16 14C18 14 22 12 22 12Z" fill="#E8A0BF" opacity="0.25" />
      <circle cx="12" cy="12" r="2" fill="#81D8D0" opacity="0.4" />
    </svg>
  );
}

/** Animated Floating Rose — decorative element */
export function FloatingRose({ className = "", delay = 0 }: { className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      animate={{
        y: [0, -15, 0],
        rotate: [0, 5, 0, -5, 0],
      }}
      transition={{
        duration: 6,
        repeat: Infinity,
        delay,
        ease: "easeInOut",
      }}
    >
      <svg viewBox="0 0 60 60" fill="none" className="w-full h-full">
        {/* Rose petals */}
        <path d="M30 25C30 25 25 15 20 18C15 21 18 28 25 30C32 32 30 25 30 25Z" fill="#E8A0BF" opacity="0.4" />
        <path d="M30 25C30 25 35 15 40 18C45 21 42 28 35 30C28 32 30 25 30 25Z" fill="#E8A0BF" opacity="0.35" />
        <path d="M30 30C30 30 20 30 18 35C16 40 23 42 30 38C37 34 30 30 30 30Z" fill="#F2C6DE" opacity="0.3" />
        <path d="M30 30C30 30 40 30 42 35C44 40 37 42 30 38C23 34 30 30 30 30Z" fill="#F2C6DE" opacity="0.25" />
        {/* Center */}
        <circle cx="30" cy="30" r="5" fill="#E8A0BF" opacity="0.5" />
        <circle cx="30" cy="30" r="2.5" fill="#F2C6DE" opacity="0.6" />
        {/* Stem */}
        <path d="M30 35C30 35 28 45 27 50C26 55 30 55 30 55C30 55 34 55 33 50C32 45 30 35 30 35Z" stroke="#81D8D0" strokeWidth="1.5" opacity="0.3" fill="none" />
        {/* Leaf */}
        <path d="M28 42C28 42 22 40 20 45C18 50 25 48 28 45" fill="#81D8D0" opacity="0.25" />
      </svg>
    </motion.div>
  );
}

/** Lace Background Pattern — subtle repeating texture */
export function LaceBackground({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none ${className}`}>
      <svg width="100%" height="100%" className="opacity-[0.025]">
        <defs>
          <pattern id="lacePattern" x="0" y="0" width="120" height="120" patternUnits="userSpaceOnUse">
            {/* Lace circles */}
            <circle cx="30" cy="30" r="20" fill="none" stroke="#E8A0BF" strokeWidth="0.5" />
            <circle cx="90" cy="30" r="20" fill="none" stroke="#81D8D0" strokeWidth="0.5" />
            <circle cx="30" cy="90" r="20" fill="none" stroke="#81D8D0" strokeWidth="0.5" />
            <circle cx="90" cy="90" r="20" fill="none" stroke="#E8A0BF" strokeWidth="0.5" />
            {/* Inner details */}
            <circle cx="30" cy="30" r="12" fill="none" stroke="#E8A0BF" strokeWidth="0.3" opacity="0.5" />
            <circle cx="90" cy="90" r="12" fill="none" stroke="#E8A0BF" strokeWidth="0.3" opacity="0.5" />
            {/* Connecting lines */}
            <path d="M50 30 L70 30 M30 50 L30 70 M90 50 L90 70 M50 90 L70 90" stroke="#81D8D0" strokeWidth="0.3" opacity="0.3" />
            {/* Small dots */}
            <circle cx="60" cy="30" r="1.5" fill="#E8A0BF" opacity="0.4" />
            <circle cx="30" cy="60" r="1.5" fill="#81D8D0" opacity="0.4" />
            <circle cx="90" cy="60" r="1.5" fill="#E8A0BF" opacity="0.4" />
            <circle cx="60" cy="90" r="1.5" fill="#81D8D0" opacity="0.4" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#lacePattern)" />
      </svg>
    </div>
  );
}

/** Animated Sparkle particles */
export function FloatingSparkles({ count = 5, className = "" }: { count?: number; className?: string }) {
  return (
    <div className={`absolute inset-0 pointer-events-none overflow-hidden ${className}`}>
      {Array.from({ length: count }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{
            left: `${15 + i * 18}%`,
            top: `${20 + (i % 3) * 25}%`,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, 10, 0],
            opacity: [0.2, 0.6, 0.2],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 4 + i * 0.5,
            repeat: Infinity,
            delay: i * 0.8,
            ease: "easeInOut",
          }}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M10 0L11 9L10 10L9 9L10 0Z" fill="#E8A0BF" opacity="0.4" />
            <path d="M10 20L11 11L10 10L9 11L10 20Z" fill="#81D8D0" opacity="0.4" />
            <path d="M0 10L9 11L10 10L9 9L0 10Z" fill="#E8A0BF" opacity="0.3" />
            <path d="M20 10L11 11L10 10L11 9L20 10Z" fill="#81D8D0" opacity="0.3" />
            <circle cx="10" cy="10" r="2" fill="#E8A0BF" opacity="0.5" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}

/** Curly ornamental vine */
export function CurlyVine({ className = "", flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg viewBox="0 0 100 200" fill="none" className={className} style={flip ? { transform: "scaleX(-1)" } : undefined}>
      <path 
        d="M20 0C20 20 35 30 35 50C35 70 20 80 20 100C20 120 35 130 35 150C35 170 20 180 20 200" 
        stroke="#E8A0BF" 
        strokeWidth="1.5" 
        strokeLinecap="round" 
        opacity="0.25" 
        fill="none"
      />
      <path 
        d="M35 25C45 25 55 30 55 40C55 50 45 55 35 55" 
        stroke="#81D8D0" 
        strokeWidth="1.2" 
        strokeLinecap="round" 
        opacity="0.2" 
        fill="none"
      />
      <path 
        d="M35 75C45 75 55 80 55 90C55 100 45 105 35 105" 
        stroke="#81D8D0" 
        strokeWidth="1.2" 
        strokeLinecap="round" 
        opacity="0.2" 
        fill="none"
      />
      <path 
        d="M35 125C45 125 55 130 55 140C55 150 45 155 35 155" 
        stroke="#81D8D0" 
        strokeWidth="1.2" 
        strokeLinecap="round" 
        opacity="0.2" 
        fill="none"
      />
      <circle cx="20" cy="50" r="3" fill="#E8A0BF" opacity="0.3" />
      <circle cx="20" cy="150" r="3" fill="#E8A0BF" opacity="0.3" />
      <circle cx="55" cy="40" r="2" fill="#81D8D0" opacity="0.25" />
      <circle cx="55" cy="90" r="2" fill="#81D8D0" opacity="0.25" />
      <circle cx="55" cy="140" r="2" fill="#81D8D0" opacity="0.25" />
    </svg>
  );
}

/** Animated Robot Icon with personality */
export function AnimatedRobot({ className = "", isActive = false }: { className?: string; isActive?: boolean }) {
  return (
    <motion.div
      className={className}
      animate={isActive ? {
        scale: [1, 1.05, 1],
        rotate: [0, -5, 5, 0],
      } : {}}
      transition={{
        duration: 2,
        repeat: isActive ? Infinity : 0,
        ease: "easeInOut",
      }}
    >
      <svg viewBox="0 0 80 80" fill="none" className="w-full h-full">
        {/* Head */}
        <rect x="20" y="20" width="40" height="35" rx="8" fill="#E8A0BF" opacity="0.3" />
        <rect x="22" y="22" width="36" height="31" rx="6" fill="white" opacity="0.9" />
        
        {/* Antenna */}
        <motion.g
          animate={isActive ? { rotate: [0, -10, 10, 0] } : {}}
          transition={{ duration: 1.5, repeat: Infinity }}
          style={{ originX: "40px", originY: "20px" }}
        >
          <line x1="40" y1="10" x2="40" y2="20" stroke="#81D8D0" strokeWidth="2" strokeLinecap="round" />
          <circle cx="40" cy="8" r="3" fill="#81D8D0" opacity="0.6" />
          <circle cx="40" cy="8" r="1.5" fill="#E8A0BF" />
        </motion.g>
        
        {/* Eyes */}
        <motion.g
          animate={isActive ? { scaleY: [1, 0.2, 1] } : {}}
          transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
        >
          <circle cx="32" cy="35" r="4" fill="#E8A0BF" opacity="0.6" />
          <circle cx="48" cy="35" r="4" fill="#E8A0BF" opacity="0.6" />
          <circle cx="32" cy="35" r="2" fill="#81D8D0" />
          <circle cx="48" cy="35" r="2" fill="#81D8D0" />
        </motion.g>
        
        {/* Smile */}
        <path d="M32 44C32 44 36 48 40 48C44 48 48 44 48 44" stroke="#E8A0BF" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
        
        {/* Body */}
        <rect x="25" y="58" width="30" height="12" rx="4" fill="#81D8D0" opacity="0.3" />
        
        {/* Arms - using motion.g with transforms instead of animating x2 */}
        <motion.g
          animate={isActive ? { x: [-2, 0, -2] } : {}}
          transition={{ duration: 1, repeat: Infinity, repeatDelay: 0.5 }}
        >
          <line x1="20" y1="62" x2="10" y2="62" stroke="#E8A0BF" strokeWidth="3" strokeLinecap="round" opacity="0.4" />
        </motion.g>
        
        <motion.g
          animate={isActive ? { x: [2, 0, 2] } : {}}
          transition={{ duration: 1, repeat: Infinity, repeatDelay: 0.5 }}
        >
          <line x1="60" y1="62" x2="70" y2="62" stroke="#E8A0BF" strokeWidth="3" strokeLinecap="round" opacity="0.4" />
        </motion.g>
        
        {/* Legs */}
        <line x1="32" y1="70" x2="32" y2="75" stroke="#81D8D0" strokeWidth="3" strokeLinecap="round" opacity="0.4" />
        <line x1="48" y1="70" x2="48" y2="75" stroke="#81D8D0" strokeWidth="3" strokeLinecap="round" opacity="0.4" />
      </svg>
    </motion.div>
  );
}