import { useState, createContext, useContext, useEffect } from "react";
import { Outlet, Link, useLocation } from "react-router";
import { Sun, Moon, Menu, X, Home, BookOpen, Sparkles, Feather, User2, Library, Globe } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { LaceBorder, Fleur, LaceBackground, FloatingRose, CurlyVine } from "./RococoDecorations";
import { useI18n } from "./I18nProvider";
import AIChatWidget from "./AIChatWidget";
import CustomCursor from "./CustomCursor";
import { soundManager } from "./SoundManager";

interface ThemeContextType { dark: boolean; toggle: () => void }
export const ThemeContext = createContext<ThemeContextType>({ dark: false, toggle: () => {} });
export const useTheme = () => useContext(ThemeContext);

function Flourish({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 20" fill="none" className={className}>
      <path d="M0 10C20 10 20 2 40 2C60 2 60 18 80 18C100 18 100 10 120 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.3" />
    </svg>
  );
}

export default function Layout() {
  const [dark, setDark] = useState(() => typeof window !== "undefined" && localStorage.getItem("theme") === "dark");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const location = useLocation();
  const { t, lang, toggleLang } = useI18n();

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  useEffect(() => { setMobileOpen(false); }, [location.pathname]);

  // Mouse interaction effects
  useEffect(() => {
    const handleMouseDown = () => {
      setIsClicking(true);
      setTimeout(() => setIsClicking(false), 150);
    };

    const handleMouseUp = () => setIsClicking(false);

    // Add hover effects to interactive elements
    const addHoverEffects = () => {
      const interactiveElements = document.querySelectorAll('button, a, [role="button"], input, select, textarea');

      interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
          setIsHovering(true);
          soundManager.playHoverSound();
        });
        element.addEventListener('mouseleave', () => setIsHovering(false));
      });
    };

    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mouseup', handleMouseUp);

    // Add hover effects after a short delay to ensure DOM is ready
    setTimeout(addHoverEffects, 100);

    return () => {
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  const nav = [
    { path: "/", labelKey: "nav.home" as const, icon: Home },
    { path: "/articles", labelKey: "nav.articles" as const, icon: BookOpen },
    { path: "/works", labelKey: "nav.works" as const, icon: Feather },
    { path: "/resources", labelKey: "nav.resources" as const, icon: Library },
    { path: "/about", labelKey: "nav.about" as const, icon: User2 },
  ];

  return (
    <ThemeContext.Provider value={{ dark, toggle: () => setDark(!dark) }}>
      {/* Custom Cursor */}
      <CustomCursor isHovering={isHovering} isClicking={isClicking} />

      <div className="min-h-screen bg-background text-foreground transition-colors duration-500 relative overflow-x-hidden">
        {/* Lace background pattern */}
        <LaceBackground className="fixed inset-0 z-0" />
        
        {/* Subtle dot pattern */}
        <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.025]" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, var(--rococo-pink) 1px, transparent 1px), radial-gradient(circle at 75% 75%, var(--tiffany) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }} />
        
        {/* Decorative floating roses */}
        <FloatingRose className="fixed top-20 left-[8%] w-16 h-16 z-0 opacity-40 hidden lg:block" delay={0} />
        <FloatingRose className="fixed top-40 right-[12%] w-20 h-20 z-0 opacity-30 hidden lg:block" delay={1.5} />
        <FloatingRose className="fixed bottom-32 left-[15%] w-14 h-14 z-0 opacity-35 hidden lg:block" delay={3} />
        
        {/* Decorative vines on sides */}
        <CurlyVine className="fixed left-0 top-1/4 h-64 w-20 z-0 opacity-50 hidden xl:block" />
        <CurlyVine className="fixed right-0 top-1/3 h-72 w-20 z-0 opacity-50 hidden xl:block" flip />

        {/* Header */}
        <header className="sticky top-0 z-50 bg-background/70 backdrop-blur-2xl">
          <div className="h-[3px] bg-gradient-to-r from-rococo-pink via-tiffany to-rococo-pink opacity-40" />
          <div className="border-b border-border">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between">
              {/* Logo */}
              <Link to="/" className="flex items-center gap-2.5 shrink-0 group" onClick={() => soundManager.playNavSound()}>
                <motion.div whileHover={{ rotate: 15, scale: 1.1 }} transition={{ type: "spring", stiffness: 300 }}
                  className="w-9 h-9 rounded-xl bg-gradient-to-br from-rococo-pink via-rococo-pink-light to-tiffany flex items-center justify-center shadow-md shadow-rococo-pink/20">
                  <Sparkles className="w-4.5 h-4.5 text-white" />
                </motion.div>
                <div className="hidden sm:block">
                  <span className="text-foreground tracking-wide" style={{ fontFamily: "'Playfair Display', serif" }}>Clementine Yu</span>
                  <Flourish className="w-16 h-3 text-rococo-pink -mt-0.5" />
                </div>
              </Link>

              {/* Desktop nav */}
              <nav className="hidden md:flex items-center gap-0.5 bg-card/60 backdrop-blur-sm border border-border rounded-2xl px-1.5 py-1">
                {nav.map((item) => {
                  const active = location.pathname === item.path || (item.path !== "/" && location.pathname.startsWith(item.path));
                  return (
                    <Link key={item.path} to={item.path} className="relative" onClick={() => soundManager.playNavSound()}>
                      {active && (
                        <motion.div layoutId="navBg" className="absolute inset-0 bg-gradient-to-r from-rococo-pink to-tiffany rounded-xl" transition={{ type: "spring", stiffness: 400, damping: 30 }} />
                      )}
                      <span className={`relative z-10 flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl transition-colors ${active ? "text-white" : "text-muted-foreground hover:text-foreground"}`} style={{ fontSize: 14 }}>
                        <item.icon className="w-4 h-4" />{t(item.labelKey)}
                      </span>
                    </Link>
                  );
                })}
              </nav>

              {/* Right controls */}
              <div className="flex items-center gap-0.5">
                {/* Language toggle */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    toggleLang();
                    soundManager.playSuccessSound();
                  }}
                  className="p-2 rounded-xl hover:bg-rococo-pink/10 text-muted-foreground hover:text-rococo-pink transition-all flex items-center gap-1"
                  title={lang === "zh" ? "Switch to English" : "切换到中文"}
                >
                  <Globe className="w-[16px] h-[16px]" />
                  <span style={{ fontSize: 12 }} className="hidden sm:inline">{lang === "zh" ? "EN" : "中"}</span>
                </motion.button>

                {/* Theme toggle */}
                <motion.button whileHover={{ scale: 1.05, rotate: 15 }} whileTap={{ scale: 0.95 }} onClick={() => {
                  setDark(!dark);
                  soundManager.playSuccessSound();
                }}
                  className="p-2.5 rounded-xl hover:bg-rococo-lavender/15 text-muted-foreground hover:text-rococo-lavender transition-all">
                  <AnimatePresence mode="wait">
                    {dark ? (
                      <motion.div key="sun" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}><Sun className="w-[18px] h-[18px]" /></motion.div>
                    ) : (
                      <motion.div key="moon" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}><Moon className="w-[18px] h-[18px]" /></motion.div>
                    )}
                  </AnimatePresence>
                </motion.button>

                {/* Mobile menu */}
                <motion.button whileTap={{ scale: 0.9 }} onClick={() => {
                  setMobileOpen(!mobileOpen);
                  soundManager.playClickSound();
                }} className="p-2.5 rounded-xl hover:bg-rococo-pink/10 text-muted-foreground md:hidden">
                  {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </motion.button>
              </div>
            </div>
          </div>
          <LaceBorder className="w-full h-2.5 opacity-60" variant="pink" />
        </header>

        {/* Mobile nav */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-40 md:hidden">
              <div className="absolute inset-0 bg-background/80 backdrop-blur-2xl" onClick={() => setMobileOpen(false)} />
              <motion.nav initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="absolute right-0 top-0 bottom-0 w-72 bg-card border-l border-border shadow-2xl p-6 pt-20 overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-rococo-pink via-tiffany to-rococo-pink opacity-30" />
                <div className="space-y-2">
                  {nav.map((item, i) => {
                    const Icon = item.icon;
                    const active = location.pathname === item.path;
                    return (
                      <motion.div key={item.path} initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: i * 0.08 }}>
                        <Link to={item.path} className={`flex items-center gap-3 px-4 py-3 rounded-2xl transition-all ${active ? "bg-gradient-to-r from-rococo-pink to-tiffany text-white shadow-md shadow-rococo-pink/20" : "text-muted-foreground hover:bg-rococo-pink/10 hover:text-foreground"}`} onClick={() => soundManager.playNavSound()}>
                          <Icon className="w-5 h-5" />{t(item.labelKey)}
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>
                {/* Language toggle in mobile */}
                <motion.button initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.4 }}
                  onClick={() => {
                    toggleLang();
                    soundManager.playSuccessSound();
                  }}
                  className="mt-4 flex items-center gap-3 px-4 py-3 rounded-2xl text-muted-foreground hover:bg-rococo-pink/10 hover:text-foreground transition-all w-full">
                  <Globe className="w-5 h-5" />
                  {lang === "zh" ? "Switch to English" : "切换到中文"}
                </motion.button>
                <div className="mt-8 flex flex-col items-center gap-2">
                  <Fleur className="w-6 h-6" />
                  <LaceBorder className="w-40 h-3" variant="pink" />
                </div>
              </motion.nav>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main */}
        <main className="relative z-10">
          <AnimatePresence mode="wait">
            <motion.div key={location.pathname} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.3 }}>
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Footer */}
        <footer className="relative z-10 mt-16">
          <LaceBorder className="w-full h-3 opacity-50" variant="mixed" />
          <div className="border-t border-border bg-gradient-to-b from-transparent to-rococo-pink/[0.03]">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10">
              <div className="flex flex-col items-center gap-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-rococo-pink to-tiffany flex items-center justify-center shadow-md shadow-rococo-pink/20">
                    <Sparkles className="w-4 h-4 text-white" />
                  </div>
                  <span style={{ fontFamily: "'Playfair Display', serif" }} className="text-foreground">Clementine-Yu</span>
                </div>
                <Fleur className="w-6 h-6" />
                <p className="text-muted-foreground text-center max-w-md" style={{ fontSize: 13 }}>
                  {t("footer.tagline")}
                </p>
                <div className="flex items-center gap-6 text-muted-foreground" style={{ fontSize: 13 }}>
                  <a href="https://github.com" target="_blank" className="hover:text-rococo-pink transition-colors" onClick={() => soundManager.playClickSound()}>GitHub</a>
                  <a href="mailto:alex@example.com" className="hover:text-tiffany transition-colors" onClick={() => soundManager.playClickSound()}>Email</a>
                  <Link to="/about" className="hover:text-rococo-pink transition-colors" onClick={() => soundManager.playNavSound()}>{t("footer.about")}</Link>
                </div>
                <LaceBorder className="w-48 h-3" variant="pink" />
                <p className="text-muted-foreground" style={{ fontSize: 12 }}>&copy; 2026 Clementine-YU. Crafted with Intelligence.The final copyright interpretation belongs to the owner.</p>
              </div>
            </div>
          </div>
        </footer>

        {/* AI Chat Widget — global */}
        <AIChatWidget />
      </div>
    </ThemeContext.Provider>
  );
}