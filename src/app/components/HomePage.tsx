import { Link } from "react-router";
import { motion } from "motion/react";
import { ArrowRight, Github, Mail, Linkedin, Clock, ChevronRight, Sparkles, Code2, Server, Database, Play, Pause, SkipBack, SkipForward, Volume2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";
import { ARTICLES, PROJECTS, SKILLS, MUSIC_TRACKS } from "../data/mock-data";
import { LaceBorder, Fleur, FloatingSparkles } from "./RococoDecorations";
import { useI18n } from "./I18nProvider";

export default function HomePage() {
  const { t } = useI18n();
  const hasTriggeredConfetti = useRef(false);

  // 音乐播放器状态
  const [currentTrack, setCurrentTrack] = useState(MUSIC_TRACKS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (!hasTriggeredConfetti.current) {
      hasTriggeredConfetti.current = true;
      // Trigger confetti animation once on page load
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#E8A0BF', '#81D8D0', '#B3EBE5', '#F2C6DE', '#A0D8D0'],
        gravity: 0.8,
        drift: 0.1,
        ticks: 200,
      });
    }
  }, []);

  // 音频时间更新
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => setCurrentTime(audio.currentTime);
    const handleEnded = () => {
      setIsPlaying(false);
      setCurrentTime(0);
    };

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [currentTrack]);

  // 播放/暂停控制
  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
    setIsPlaying(!isPlaying);
  };

  // 切换歌曲
  const nextTrack = () => {
    const currentIndex = MUSIC_TRACKS.findIndex(track => track.id === currentTrack.id);
    const nextIndex = (currentIndex + 1) % MUSIC_TRACKS.length;
    setCurrentTrack(MUSIC_TRACKS[nextIndex]);
    setCurrentTime(0);
    setIsPlaying(false);
  };

  const prevTrack = () => {
    const currentIndex = MUSIC_TRACKS.findIndex(track => track.id === currentTrack.id);
    const prevIndex = currentIndex === 0 ? MUSIC_TRACKS.length - 1 : currentIndex - 1;
    setCurrentTrack(MUSIC_TRACKS[prevIndex]);
    setCurrentTime(0);
    setIsPlaying(false);
  };

  // 进度条控制
  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;
    if (!audio) return;

    const newTime = parseFloat(e.target.value);
    audio.currentTime = newTime;
    setCurrentTime(newTime);
  };

  // 音量控制
  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;
    if (!audio) return;

    const newVolume = parseFloat(e.target.value);
    audio.volume = newVolume;
    setVolume(newVolume);
  };

  // 格式化时间
  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const featuredArticles = ARTICLES.slice(0, 3);
  const featuredProjects = PROJECTS.slice(0, 2);
  const topSkills = SKILLS.filter(s => s.level >= 70);

  const skillGroups = [
    { label: t("home.frontend"), skills: topSkills.filter(s => s.category === "frontend"), gradient: "from-rococo-pink/15 to-rococo-pink/5", dot: "bg-rococo-pink" },
    { label: t("home.backend"), skills: topSkills.filter(s => s.category === "backend"), gradient: "from-tiffany/15 to-tiffany/5", dot: "bg-tiffany" },
    { label: "DevOps", skills: topSkills.filter(s => s.category === "devops" || s.category === "other"), gradient: "from-rococo-lavender/15 to-rococo-lavender/5", dot: "bg-rococo-lavender" },
  ];

  return (
    <div>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-rococo-pink/[0.06] via-transparent to-tiffany/[0.06]" />
        <div className="absolute top-20 right-[15%] w-64 h-64 bg-rococo-pink/[0.08] rounded-full blur-[100px]" />
        <div className="absolute bottom-10 left-[10%] w-48 h-48 bg-tiffany/[0.08] rounded-full blur-[80px]" />
        
        {/* Floating sparkles */}
        <FloatingSparkles count={6} />

        <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-16 pb-20 sm:pt-24 sm:pb-28 relative">
          <div className="max-w-2xl">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-gradient-to-r from-rococo-pink/10 to-tiffany/10 text-rococo-pink-deep border border-rococo-pink/15 rounded-full mb-5" style={{ fontSize: 13 }}>
                <Sparkles className="w-3.5 h-3.5" /> {t("home.badge")}
              </span>
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              className="text-foreground mb-4 leading-tight" style={{ fontSize: 42, fontFamily: "'Playfair Display', 'Noto Serif SC', serif" }}>
              {t("home.greeting")} <span className="bg-gradient-to-r from-rococo-pink to-tiffany bg-clip-text text-transparent"> Clementine Yu</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
              className="text-muted-foreground mb-8 max-w-lg" style={{ fontSize: 16, lineHeight: 1.8 }}>
              {t("home.subtitle")}
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
              className="flex flex-wrap items-center gap-3">
              <Link to="/works">
                <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-rococo-pink to-tiffany text-white rounded-xl shadow-lg shadow-rococo-pink/20 hover:opacity-90 transition-opacity"
                  style={{ fontSize: 14 }}>
                  {t("home.viewWorks")} <ArrowRight className="w-4 h-4" />
                </motion.button>
              </Link>
              <Link to="/articles">
                <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 px-6 py-2.5 bg-card border border-border text-foreground rounded-xl hover:border-rococo-pink/30 hover:shadow-md transition-all"
                  style={{ fontSize: 14 }}>
                  {t("home.articles")}
                </motion.button>
              </Link>
            </motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
              className="flex items-center gap-3 mt-8">
              {[
                { icon: Github, href: "https://github.com", label: "GitHub" },
                { icon: Linkedin, href: "#", label: "LinkedIn" },
                { icon: Mail, href: "mailto:2356849044@qq.com", label: "Email" },
              ].map(({ icon: Icon, href, label }) => (
                <motion.a key={label} href={href} target="_blank" whileHover={{ scale: 1.15, y: -2 }}
                  className="p-2.5 rounded-xl hover:bg-rococo-pink/10 text-muted-foreground hover:text-rococo-pink transition-all" title={label}>
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </motion.div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <LaceBorder className="w-full h-3 opacity-50" variant="mixed" />
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* ── Music Player ── */}
        <motion.section initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-20">
          <div className="bg-gradient-to-r from-rococo-pink/[0.08] via-card to-tiffany/[0.08] border border-rococo-pink/15 rounded-3xl p-6 overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-foreground" style={{ fontFamily: "'Playfair Display', 'Noto Serif SC', serif", fontSize: 20 }}>
                🎵 Now Playing
              </h2>
              <span className="text-muted-foreground" style={{ fontSize: 12 }}>
                {currentTrack.genre}
              </span>
            </div>

            <div className="flex items-center gap-4">
              {/* 专辑封面 */}
              <div className="relative">
                <img
                  src={currentTrack.coverImage}
                  alt={currentTrack.title}
                  className="w-16 h-16 rounded-xl object-cover shadow-md"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-xl" />
              </div>

              {/* 歌曲信息 */}
              <div className="flex-1 min-w-0">
                <h3 className="text-foreground font-medium truncate" style={{ fontSize: 16 }}>
                  {currentTrack.title}
                </h3>
                <p className="text-muted-foreground truncate" style={{ fontSize: 14 }}>
                  {currentTrack.artist}
                </p>
              </div>

              {/* 播放控制 */}
              <div className="flex items-center gap-2">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={prevTrack}
                  className="p-2 rounded-lg hover:bg-rococo-pink/10 text-muted-foreground hover:text-rococo-pink transition-all"
                >
                  <SkipBack className="w-4 h-4" />
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={togglePlay}
                  className="p-3 rounded-xl bg-gradient-to-r from-rococo-pink to-tiffany text-white shadow-lg hover:shadow-xl transition-all"
                >
                  {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={nextTrack}
                  className="p-2 rounded-lg hover:bg-tiffany/10 text-muted-foreground hover:text-tiffany transition-all"
                >
                  <SkipForward className="w-4 h-4" />
                </motion.button>
              </div>

              {/* 时间显示 */}
              <div className="text-muted-foreground" style={{ fontSize: 12, minWidth: '80px', textAlign: 'right' }}>
                {formatTime(currentTime)} / {formatTime(currentTrack.duration)}
              </div>
            </div>

            {/* 进度条 */}
            <div className="mt-4">
              <input
                type="range"
                min="0"
                max={currentTrack.duration}
                value={currentTime}
                onChange={handleProgressChange}
                className="w-full h-1 bg-rococo-pink/20 rounded-lg appearance-none cursor-pointer slider"
                style={{
                  background: `linear-gradient(to right, #E8A0BF 0%, #E8A0BF ${((currentTime / currentTrack.duration) * 100)}%, #E8A0BF20 ${((currentTime / currentTrack.duration) * 100)}%, #E8A0BF20 100%)`
                }}
              />
            </div>

            {/* 音量控制 */}
            <div className="flex items-center gap-2 mt-3">
              <Volume2 className="w-4 h-4 text-muted-foreground" />
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={volume}
                onChange={handleVolumeChange}
                className="flex-1 h-1 bg-tiffany/20 rounded-lg appearance-none cursor-pointer slider"
                style={{
                  background: `linear-gradient(to right, #81D8D0 0%, #81D8D0 ${(volume * 100)}%, #81D8D020 ${(volume * 100)}%, #81D8D020 100%)`
                }}
              />
            </div>
          </div>

          {/* 隐藏的音频元素 */}
          <audio
            ref={audioRef}
            src={currentTrack.audioUrl}
            preload="metadata"
          />
        </motion.section>

        {/* ── Tech Stack Cards ── */}
        <motion.section initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { icon: Code2, title: t("home.frontend"), desc: t("home.frontendDesc"), gradient: "from-rococo-pink/10 to-rococo-pink/5", iconBg: "from-rococo-pink to-rococo-pink-deep" },
              { icon: Server, title: t("home.backend"), desc: t("home.backendDesc"), gradient: "from-tiffany/10 to-tiffany/5", iconBg: "from-tiffany to-tiffany-deep" },
              { icon: Database, title: t("home.infra"), desc: t("home.infraDesc"), gradient: "from-rococo-lavender/10 to-rococo-lavender/5", iconBg: "from-rococo-lavender to-rococo-pink" },
            ].map((item, i) => (
              <motion.div key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`bg-gradient-to-br ${item.gradient} border border-border rounded-3xl p-6 hover:shadow-lg hover:shadow-rococo-pink/5 transition-all duration-500 group`}>
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${item.iconBg} flex items-center justify-center mb-4 shadow-md group-hover:scale-110 transition-transform`}>
                  <item.icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-foreground mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>{item.title}</h3>
                <p className="text-muted-foreground" style={{ fontSize: 13, lineHeight: 1.7 }}>{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* ── Featured Articles ── */}
        <motion.section initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-20">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-foreground" style={{ fontFamily: "'Playfair Display', 'Noto Serif SC', serif" }}>{t("home.recentArticles")}</h2>
            <Link to="/articles" className="flex items-center gap-1 text-rococo-pink hover:text-rococo-pink-deep transition-colors" style={{ fontSize: 14 }}>
              {t("home.allArticles")} <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {featuredArticles.map((article, i) => (
              <motion.div key={article.id} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}>
                <Link to={`/article/${article.id}`}
                  className="group block bg-card border border-border rounded-3xl overflow-hidden hover:shadow-xl hover:shadow-rococo-pink/8 hover:border-rococo-pink/25 transition-all duration-500">
                  <div className="aspect-[16/9] overflow-hidden relative">
                    <img src={article.coverImage} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-1 bg-white/90 dark:bg-card/90 backdrop-blur-sm text-rococo-pink-deep rounded-full" style={{ fontSize: 11 }}>{article.category}</span>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-foreground group-hover:text-rococo-pink-deep transition-colors line-clamp-2 mb-2" style={{ fontFamily: "'Playfair Display', 'Noto Serif SC', serif" }}>{article.title}</h3>
                    <p className="text-muted-foreground line-clamp-2 mb-3" style={{ fontSize: 13 }}>{article.summary}</p>
                    <div className="flex items-center gap-3 text-muted-foreground" style={{ fontSize: 12 }}>
                      <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{article.readTime} {t("home.min")}</span>
                      <span>{article.createdAt}</span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* ── Featured Projects ── */}
        <motion.section initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-20">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-foreground" style={{ fontFamily: "'Playfair Display', 'Noto Serif SC', serif" }}>{t("home.featuredWorks")}</h2>
            <Link to="/works" className="flex items-center gap-1 text-tiffany hover:text-tiffany-deep transition-colors" style={{ fontSize: 14 }}>
              {t("home.allWorks")} <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {featuredProjects.map((project, i) => (
              <motion.div key={project.id} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}>
                <Link to="/works"
                  className="group block bg-card border border-border rounded-3xl overflow-hidden hover:shadow-xl hover:shadow-rococo-pink/8 hover:border-rococo-pink/25 transition-all duration-500">
                  <div className="aspect-[2/1] overflow-hidden relative">
                    <img src={project.coverImage} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-5 right-5">
                      <p className="text-white/70 mb-1" style={{ fontSize: 12 }}>{project.role} · {project.year}</p>
                      <h3 className="text-white" style={{ fontSize: 20, fontFamily: "'Playfair Display', serif" }}>{project.title}</h3>
                    </div>
                  </div>
                  <div className="p-5">
                    <p className="text-muted-foreground mb-3" style={{ fontSize: 13 }}>{project.description}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 4).map(tech => (
                        <span key={tech} className="px-2 py-0.5 bg-gradient-to-r from-rococo-pink/10 to-tiffany/10 text-rococo-pink-deep dark:text-rococo-pink rounded-full border border-rococo-pink/10" style={{ fontSize: 11 }}>{tech}</span>
                      ))}
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* ── Core Skills — Tag Cloud ── */}
        <motion.section initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-20">
          <h2 className="text-foreground mb-8" style={{ fontFamily: "'Playfair Display', 'Noto Serif SC', serif" }}>{t("home.coreSkills")}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {skillGroups.map((group, gi) => (
              <motion.div key={group.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: gi * 0.1 }}
                className="bg-card border border-border rounded-3xl p-5 hover:shadow-md hover:border-rococo-pink/20 transition-all">
                <div className="flex items-center gap-2 mb-4">
                  <div className={`w-2 h-2 rounded-full ${group.dot}`} />
                  <span className="text-muted-foreground" style={{ fontSize: 13 }}>{group.label}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <motion.span key={skill.name} whileHover={{ scale: 1.05, y: -1 }}
                      className="px-3 py-1.5 bg-gradient-to-r from-rococo-pink/[0.08] to-tiffany/[0.08] text-foreground rounded-xl border border-rococo-pink/10 hover:border-rococo-pink/25 hover:shadow-sm transition-all cursor-default"
                      style={{ fontSize: 13 }}>
                      {skill.name}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
          <div className="mt-5 text-center">
            <Link to="/about" className="text-rococo-pink hover:text-rococo-pink-deep transition-colors inline-flex items-center gap-1" style={{ fontSize: 13 }}>
              {t("home.fullSkills")} <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.section>

        {/* ── CTA ── */}
        <motion.section initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10">
          <div className="relative bg-gradient-to-r from-rococo-pink/[0.08] via-card to-tiffany/[0.08] border border-rococo-pink/15 rounded-3xl p-8 sm:p-12 text-center overflow-hidden">
            <div className="absolute -top-16 -right-16 w-40 h-40 bg-rococo-pink/10 rounded-full blur-[60px]" />
            <div className="absolute -bottom-12 -left-12 w-36 h-36 bg-tiffany/10 rounded-full blur-[50px]" />
            <div className="relative">
              <h2 className="text-foreground mb-3" style={{ fontFamily: "'Playfair Display', 'Noto Serif SC', serif", fontSize: 26 }}>
                {t("home.ctaTitle")}
              </h2>
              <Fleur className="w-6 h-6 mx-auto mb-3" />
              <p className="text-muted-foreground mb-6 max-w-md mx-auto" style={{ fontSize: 14, lineHeight: 1.7 }}>
                {t("home.ctaDesc")}
              </p>
              <div className="flex items-center justify-center gap-3">
                <motion.a href="mailto:2356849044@qq.com" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-rococo-pink to-tiffany text-white rounded-xl shadow-lg shadow-rococo-pink/15 hover:opacity-90 transition-opacity"
                  style={{ fontSize: 14 }}>
                  <Mail className="w-4 h-4" /> {t("home.contactMe")}
                </motion.a>
                <motion.a href="https://github.com" target="_blank" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 px-6 py-2.5 bg-card border border-border text-foreground rounded-xl hover:border-rococo-pink/30 transition-all"
                  style={{ fontSize: 14 }}>
                  <Github className="w-4 h-4" /> GitHub
                </motion.a>
              </div>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
}