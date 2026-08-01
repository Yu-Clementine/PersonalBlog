import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import ReactMarkdown from "react-markdown";
import { ArrowLeft, ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import { LIFE_STORIES } from "../data/mock-data";
import { LaceBorder, RococoDivider, LaceFrame, Fleur } from "./RococoDecorations";
import { useI18n } from "./I18nProvider";

export default function LifeDetailPage() {
  const { id } = useParams();
  const { t } = useI18n();
  const story = LIFE_STORIES.find(s => s.id === id) || LIFE_STORIES[0];
  const [currentImg, setCurrentImg] = useState(0);
  const [showVideo, setShowVideo] = useState(false);

  // 页面加载时滚动到顶部
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]); // 当路由参数改变时也滚动到顶部

  const others = LIFE_STORIES.filter(s => s.id !== story.id);

  const colorMap: Record<string, string> = {
    tiffany: "from-tiffany to-tiffany-deep",
    pink: "from-rococo-pink to-rococo-pink-deep",
    gold: "from-rococo-gold to-rococo-pink",
    lavender: "from-rococo-lavender to-tiffany",
  };

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-8">
      {/* Back */}
      <Link to="/about" className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-rococo-pink transition-colors mb-6 group" style={{ fontSize: 13 }}>
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> {t("life.backToAbout")}
      </Link>

      {/* Hero */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative mb-10">
        <LaceFrame className="rounded-3xl overflow-hidden">
          <div className="relative aspect-[2.2/1] sm:aspect-[2.5/1] rounded-3xl overflow-hidden shadow-2xl shadow-tiffany/10">
            <img src={story.coverImage} alt="" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

            {/* Play video button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowVideo(true)}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white hover:bg-white/30 transition-colors shadow-2xl"
            >
              <Play className="w-7 h-7 ml-1" />
            </motion.button>

            {/* Title overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
              <span style={{ fontSize: 36 }} className="block mb-2">{story.icon}</span>
              <h1 className="text-white mb-1" style={{ fontSize: 32, fontFamily: "'Playfair Display', 'Noto Serif SC', serif" }}>{story.title}</h1>
              <p className="text-white/70" style={{ fontSize: 15 }}>{story.subtitle}</p>
            </div>
          </div>
        </LaceFrame>

        {/* Lace border under hero */}
        <LaceBorder className="w-full h-4 mt-2" variant="mixed" />
      </motion.div>

      {/* Video Modal */}
      <AnimatePresence>
        {showVideo && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4" onClick={() => setShowVideo(false)}>
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              onClick={e => e.stopPropagation()}
              className="relative w-full max-w-3xl aspect-video rounded-3xl overflow-hidden shadow-2xl border border-tiffany/20"
            >
              <iframe src={story.videoUrl} className="w-full h-full" allowFullScreen allow="autoplay; encrypted-media" title="Video" />
              <button onClick={() => setShowVideo(false)} className="absolute top-3 right-3 p-2 bg-black/40 backdrop-blur-sm rounded-xl text-white hover:bg-black/60 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Gallery carousel */}
      <motion.section initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="mb-12">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-foreground flex items-center gap-2" style={{ fontFamily: "'Playfair Display', serif" }}>
            <Fleur className="w-5 h-5" /> {t("life.gallery")}
          </h2>
          <div className="flex items-center gap-1.5">
            <motion.button whileTap={{ scale: 0.9 }} onClick={() => setCurrentImg((currentImg - 1 + story.gallery.length) % story.gallery.length)}
              className="p-2 rounded-xl bg-card border border-border hover:border-tiffany/30 text-muted-foreground hover:text-tiffany transition-all">
              <ChevronLeft className="w-4 h-4" />
            </motion.button>
            <span className="text-muted-foreground px-2" style={{ fontSize: 12 }}>{currentImg + 1} / {story.gallery.length}</span>
            <motion.button whileTap={{ scale: 0.9 }} onClick={() => setCurrentImg((currentImg + 1) % story.gallery.length)}
              className="p-2 rounded-xl bg-card border border-border hover:border-tiffany/30 text-muted-foreground hover:text-tiffany transition-all">
              <ChevronRight className="w-4 h-4" />
            </motion.button>
          </div>
        </div>

        <div className="relative rounded-3xl overflow-hidden aspect-[16/9] bg-accent border border-border shadow-lg shadow-tiffany/5">
          <AnimatePresence mode="wait">
            <motion.img
              key={currentImg}
              src={story.gallery[currentImg]}
              alt=""
              className="w-full h-full object-cover"
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
            />
          </AnimatePresence>
          {/* Lace overlay at bottom */}
          <div className="absolute bottom-0 left-0 right-0">
            <LaceBorder className="w-full h-3" variant="tiffany" />
          </div>
        </div>

        {/* Thumbnails */}
        <div className="flex gap-2 mt-3 justify-center">
          {story.gallery.map((img, i) => (
            <motion.button key={i} whileTap={{ scale: 0.9 }} onClick={() => setCurrentImg(i)}
              className={`w-16 h-12 rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                i === currentImg ? "border-tiffany shadow-md shadow-tiffany/20 scale-105" : "border-border opacity-60 hover:opacity-100"
              }`}>
              <img src={img} alt="" className="w-full h-full object-cover" />
            </motion.button>
          ))}
        </div>
      </motion.section>

      <RococoDivider className="mb-10" />

      {/* Content */}
      <motion.article initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
        className="prose prose-neutral dark:prose-invert max-w-none mb-14 [&_h1]:text-foreground [&_h2]:text-foreground [&_h3]:text-foreground [&_p]:text-foreground [&_li]:text-foreground [&_strong]:text-tiffany-deep dark:[&_strong]:text-tiffany [&_code]:bg-tiffany/10 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded-lg [&_code]:text-tiffany-deep [&_pre]:bg-[#0F1A1A] [&_pre]:rounded-2xl [&_pre]:p-5 [&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_pre_code]:text-inherit [&_blockquote]:border-tiffany/40 [&_blockquote]:bg-tiffany/[0.04] [&_blockquote]:rounded-r-xl [&_blockquote]:py-1 [&_blockquote]:italic [&_a]:text-rococo-pink [&_a]:no-underline [&_h2]:font-[Playfair_Display] [&_h3]:font-[Playfair_Display] [&_h1]:font-[Playfair_Display]">
        <ReactMarkdown>{story.content}</ReactMarkdown>
      </motion.article>

      <RococoDivider className="mb-10" />

      {/* Other life stories */}
      <motion.section initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <h2 className="text-foreground mb-5 flex items-center gap-2" style={{ fontFamily: "'Playfair Display', serif" }}>
          <Fleur className="w-5 h-5" /> {t("life.moreLife")}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {others.map((s, i) => (
            <motion.div key={s.id} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}>
              <Link to={`/life/${s.id}`} className="group block relative rounded-2xl overflow-hidden aspect-[4/3] shadow-md hover:shadow-xl hover:shadow-tiffany/10 transition-all duration-500">
                <img src={s.coverImage} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <span style={{ fontSize: 20 }}>{s.icon}</span>
                  <h3 className="text-white mt-1" style={{ fontSize: 15, fontFamily: "'Playfair Display', serif" }}>{s.title}</h3>
                  <p className="text-white/60" style={{ fontSize: 12 }}>{s.subtitle}</p>
                </div>
                {/* Lace on hover */}
                <div className="absolute top-0 left-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity">
                  <LaceBorder className="w-full h-3" variant="tiffany" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.section>
    </div>
  );
}