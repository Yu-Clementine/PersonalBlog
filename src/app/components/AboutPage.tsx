import { useState, useEffect, useCallback } from "react";
import { motion } from "motion/react";
import { Link } from "react-router";
import { useLogto } from '@logto/react';
import {
  Github, Linkedin, Mail, MapPin, Briefcase, GraduationCap,
  Trophy, BookOpen, Camera, Mountain, Coffee,
  ChevronRight, Heart, Play, FolderKanban,
} from "lucide-react";
import { SKILLS, TIMELINE, LIFE_STORIES } from "../data/mock-data";
import { LaceBorder, RococoDivider, LaceFrame, Fleur, RococoCorner, FloatingSparkles, FloatingRose } from "./RococoDecorations";
import { useI18n } from "./I18nProvider";

export default function AboutPage() {
  const { t } = useI18n();
  const { isAuthenticated, signIn, signOut, getIdTokenClaims } = useLogto();
  const frontend = SKILLS.filter(s => s.category === "frontend");
  const backend = SKILLS.filter(s => s.category === "backend");
  const devops = SKILLS.filter(s => s.category === "devops" || s.category === "other");
  const iconMap = { work: Briefcase, education: GraduationCap, milestone: Trophy, project: FolderKanban };

  // 当前站点主页与登录回调地址
  const callbackUrl = `${window.location.origin}/callback`;
  const homeUrl = window.location.origin;

  // 登录时只用标准回调地址，避免 redirect_uri 校验失败
  const doSignIn = async () => {
    await signIn({ redirectUri: callbackUrl });
  };

  const doSignOut = async () => {
    await signOut(homeUrl);
  };

  // 留言板数据
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Array<{ id: number; user: string; provider: string; text: string; createdAt: string; userId: string }>>([]);

  useEffect(() => {
    const storedMessages = localStorage.getItem("about_board_messages");
    if (storedMessages) setMessages(JSON.parse(storedMessages));
  }, []);

  useEffect(() => {
    localStorage.setItem("about_board_messages", JSON.stringify(messages));
  }, [messages]);

  // 获取当前用户唯一ID
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  useEffect(() => {
    if (!isAuthenticated) {
      setCurrentUserId(null);
      return;
    }
    getIdTokenClaims().then(claims => {
      setCurrentUserId(claims?.sub || null);
    });
  }, [isAuthenticated, getIdTokenClaims]);

  const handlePostMessage = async () => {
    if (!isAuthenticated || !message.trim()) return;
    const claims = await getIdTokenClaims();
    const userName = claims?.name || claims?.username || '用户';
    const userId = claims?.sub || '';
    const newMsg = { id: Date.now(), user: userName, provider: 'Logto', text: message.trim(), createdAt: new Date().toLocaleString(), userId };
    setMessages(prev => [newMsg, ...prev]);
    setMessage("");
  };

  // 删除留言，仅允许本人
  const handleDeleteMessage = useCallback((id: number) => {
    setMessages(prev => prev.filter(msg => msg.id !== id));
  }, []);

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-8 relative">
      {/* Decorative background elements */}
      <FloatingSparkles count={6} className="opacity-50" />
      <FloatingRose className="absolute top-20 right-4 w-24 h-24 opacity-15 hidden md:block" delay={1} />
      <FloatingRose className="absolute bottom-40 left-4 w-16 h-16 opacity-20 hidden md:block" delay={2.5} />

      {/* ── Intro ── */}
      <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-14">
        <LaceFrame>
          <div className="bg-card border border-border rounded-3xl p-6 sm:p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-rococo-pink/[0.04] rounded-full blur-[60px]" />
            <div className="absolute bottom-0 left-0 w-36 h-36 bg-tiffany/[0.04] rounded-full blur-[50px]" />
            <div className="flex flex-col sm:flex-row gap-8 items-start relative">
              <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 200, delay: 0.1 }} className="relative shrink-0">
                <div className="w-28 h-28 rounded-3xl overflow-hidden shadow-xl shadow-rococo-pink/25">
                  <img 
                    src="/avatar.jpg" 
                    alt="Profile" 
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      // Fallback to initial if image fails to load
                      e.currentTarget.style.display = 'none';
                      e.currentTarget.parentElement!.innerHTML = '<div class="w-full h-full bg-gradient-to-br from-rococo-pink via-rococo-pink-light to-tiffany flex items-center justify-center text-white" style="font-size: 44px; font-family: \'Playfair Display\', serif;">A</div>';
                    }}
                  />
                </div>
                <LaceBorder className="w-28 h-3 mt-1.5" variant="pink" />
              </motion.div>
              <div className="flex-1">
                <h1 className="text-foreground mb-1" style={{ fontFamily: "'Playfair Display', 'Noto Serif SC', serif", fontSize: 32 }}>{t("about.title")}</h1>
                <div className="flex items-center gap-3 mb-4">
                  <p className="text-muted-foreground flex items-center gap-1.5" style={{ fontSize: 14 }}>
                    <MapPin className="w-4 h-4 text-rococo-pink" /> {t("about.location")}
                  </p>
                  <Fleur className="w-4 h-4" />
                </div>
                <p className="text-foreground mb-4" style={{ fontSize: 15, lineHeight: 1.9 }}>
                  {t("about.bio1")} <strong className="text-rococo-pink-deep dark:text-rococo-pink">{t("about.techStack")}</strong> {t("about.bio1end")}
                </p>
                <p className="text-foreground mb-6" style={{ fontSize: 15, lineHeight: 1.9 }}>{t("about.bio2")}</p>
                <div className="flex items-center gap-3">
                  {[
                    { icon: Github, href: "https://github.com", label: "GitHub" },
                    { icon: Linkedin, href: "#", label: "LinkedIn" },
                    { icon: Mail, href: "mailto:alex@example.com", label: "Email" },
                  ].map(({ icon: Icon, href, label }) => (
                    <motion.a key={label} href={href} target="_blank" whileHover={{ scale: 1.15, y: -2 }}
                      className="p-2.5 rounded-xl bg-rococo-pink/[0.06] border border-rococo-pink/10 hover:bg-rococo-pink/15 text-muted-foreground hover:text-rococo-pink transition-all" title={label}>
                      <Icon className="w-5 h-5" />
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </LaceFrame>
      </motion.section>

      <RococoDivider className="mb-14" />

      {/* ── Values ── */}
      <motion.section initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-14">
        <h2 className="text-foreground mb-6 flex items-center gap-2" style={{ fontFamily: "'Playfair Display', serif" }}>
          <Fleur className="w-5 h-5" /> {t("about.values")}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { emoji: "🎯", title: t("about.detail"), desc: t("about.detailDesc") },
            { emoji: "🔄", title: t("about.iterate"), desc: t("about.iterateDesc") },
            { emoji: "🤝", title: t("about.collab"), desc: t("about.collabDesc") },
          ].map((v, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative bg-card border border-border rounded-3xl p-6 hover:shadow-lg hover:shadow-rococo-pink/5 hover:border-rococo-pink/25 transition-all duration-500">
              <RococoCorner className="absolute -top-1 -right-1 w-8 h-8 opacity-40" flip />
              <span style={{ fontSize: 28 }} className="block mb-3">{v.emoji}</span>
              <h3 className="text-foreground mb-1.5" style={{ fontFamily: "'Playfair Display', serif" }}>{v.title}</h3>
              <p className="text-muted-foreground" style={{ fontSize: 13, lineHeight: 1.7 }}>{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* ── Skills — Tag Cloud ── */}
      <motion.section initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-14">
        <h2 className="text-foreground mb-6 flex items-center gap-2" style={{ fontFamily: "'Playfair Display', serif" }}>
          <Fleur className="w-5 h-5" /> {t("about.skills")}
        </h2>
        <div className="space-y-4">
          {[
            { label: t("about.frontendLabel"), skills: frontend, dot: "bg-rococo-pink", tagBg: "from-rococo-pink/[0.08] to-rococo-pink/[0.03]", border: "border-rococo-pink/12 hover:border-rococo-pink/25" },
            { label: t("about.backendLabel"), skills: backend, dot: "bg-tiffany", tagBg: "from-tiffany/[0.08] to-tiffany/[0.03]", border: "border-tiffany/12 hover:border-tiffany/25" },
            { label: t("about.devopsLabel"), skills: devops, dot: "bg-rococo-lavender", tagBg: "from-rococo-lavender/[0.08] to-rococo-lavender/[0.03]", border: "border-rococo-lavender/12 hover:border-rococo-lavender/25" },
          ].map((group) => (
            <div key={group.label} className="relative bg-card border border-border rounded-3xl p-6 hover:border-rococo-pink/20 transition-all">
              <LaceBorder className="absolute top-0 left-4 right-4 h-2" variant="pink" />
              <div className="flex items-center gap-2 mb-4 mt-1">
                <div className={`w-2 h-2 rounded-full ${group.dot}`} />
                <span className="text-muted-foreground" style={{ fontSize: 13 }}>{group.label}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill, si) => (
                  <motion.span key={skill.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: si * 0.05 }}
                    whileHover={{ scale: 1.06, y: -2 }}
                    className={`px-3.5 py-1.5 bg-gradient-to-r ${group.tagBg} text-foreground rounded-xl border ${group.border} shadow-sm hover:shadow-md transition-all cursor-default`}
                    style={{ fontSize: 13 }}>
                    {skill.name}
                  </motion.span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      <RococoDivider className="mb-14" />

      {/* ── Timeline ── */}
      <motion.section initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-14">
        <h2 className="text-foreground mb-6 flex items-center gap-2" style={{ fontFamily: "'Playfair Display', serif" }}>
          <Fleur className="w-5 h-5" /> {t("about.experience")}
        </h2>
        <div className="relative">
          <div className="absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-rococo-pink via-tiffany to-transparent" />
          <div className="space-y-5">
            {TIMELINE.map((item, i) => {
              const Icon = iconMap[item.type];
              return (
                <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }} className="flex gap-4 pl-0">
                  <div className="relative z-10 shrink-0">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-md ${
                      item.type === "work" ? "bg-gradient-to-br from-rococo-pink to-rococo-pink-deep shadow-rococo-pink/20" :
                      item.type === "education" ? "bg-gradient-to-br from-tiffany to-tiffany-deep shadow-tiffany/20" :
                      item.type === "project" ? "bg-gradient-to-br from-rococo-lavender to-tiffany shadow-tiffany/20" :
                      "bg-gradient-to-br from-rococo-gold to-rococo-pink shadow-rococo-gold/20"
                    }`}>
                      <Icon className="w-4.5 h-4.5 text-white" />
                    </div>
                  </div>
                  <div className="bg-card border border-border rounded-2xl p-4 flex-1 hover:shadow-md hover:border-rococo-pink/20 transition-all group">
                    <span className="text-rococo-pink" style={{ fontSize: 12 }}>{item.year}</span>
                    <h4 className="text-foreground mt-0.5 group-hover:text-rococo-pink-deep transition-colors" style={{ fontFamily: "'Playfair Display', serif" }}>{item.title}</h4>
                    <p className="text-muted-foreground mt-1" style={{ fontSize: 13 }}>{item.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.section>

      <RococoDivider className="mb-14" />

      {/* ── Life / Hobbies — Clickable cards ── */}
      <motion.section initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-14">
        <h2 className="text-foreground mb-2 flex items-center gap-2" style={{ fontFamily: "'Playfair Display', serif" }}>
          <Fleur className="w-5 h-5" /> {t("about.life")}
        </h2>
        <p className="text-muted-foreground mb-6" style={{ fontSize: 13 }}>{t("about.lifeHint")}</p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {LIFE_STORIES.map((story, i) => (
            <motion.div key={story.id} initial={{ opacity: 0, y: 20, scale: 0.95 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true }}
              transition={{ delay: i * 0.1, type: "spring", stiffness: 200 }}>
              <Link to={`/life/${story.id}`} className="group block relative rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-rococo-pink/15 transition-all duration-500">
                <div className="aspect-[3/4] relative">
                  <img src={story.coverImage} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute top-0 left-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <LaceBorder className="w-full h-3" variant="pink" />
                  </div>
                  <motion.div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <Play className="w-5 h-5 ml-0.5" />
                  </motion.div>
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <span style={{ fontSize: 24 }}>{story.icon}</span>
                    <h3 className="text-white mt-1 group-hover:text-rococo-pink-light transition-colors" style={{ fontSize: 16, fontFamily: "'Playfair Display', serif" }}>{story.title}</h3>
                    <p className="text-white/60" style={{ fontSize: 12 }}>{story.subtitle}</p>
                    <div className="flex items-center gap-1 mt-2 text-white/50 group-hover:text-rococo-pink-light transition-colors" style={{ fontSize: 11 }}>
                      <span>{t("about.more")}</span>
                      <ChevronRight className="w-3 h-3" />
                    </div>
                  </div>
                  <div className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-rococo-pink/30 transition-colors duration-500 pointer-events-none" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Hobby icons */}
        <div className="mt-6 bg-card border border-border rounded-3xl p-6 relative overflow-hidden">
          <LaceBorder className="absolute bottom-0 left-4 right-4 h-2" variant="mixed" />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            {[
              { icon: Mountain, label: t("about.hiker"), desc: t("about.hikerDesc"), color: "text-tiffany", bg: "bg-tiffany/8" },
              { icon: Camera, label: t("about.photo"), desc: t("about.photoDesc"), color: "text-rococo-pink", bg: "bg-rococo-pink/8" },
              { icon: Coffee, label: t("about.caffeine"), desc: t("about.caffeineDesc"), color: "text-rococo-gold", bg: "bg-rococo-gold/8" },
              { icon: BookOpen, label: t("about.learning"), desc: t("about.learningDesc"), color: "text-rococo-lavender", bg: "bg-rococo-lavender/8" },
            ].map((h) => (
              <motion.div key={h.label} whileHover={{ y: -3 }} className="flex flex-col items-center gap-2 cursor-default">
                <div className={`w-11 h-11 rounded-xl ${h.bg} flex items-center justify-center`}>
                  <h.icon className={`w-5 h-5 ${h.color}`} />
                </div>
                <p className="text-foreground" style={{ fontSize: 14 }}>{h.label}</p>
                <p className="text-muted-foreground" style={{ fontSize: 12 }}>{h.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* ── 留言板 ── */}
      <motion.section initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-14">
        <div className="bg-card border border-border rounded-3xl p-6">
          <h2 className="text-foreground mb-4 flex items-center gap-2" style={{ fontFamily: "'Playfair Display', serif" }}>
            <Fleur className="w-5 h-5" /> {t("about.msgBoard")}
          </h2>

          {/* 登录区 */}
          <div className="mb-4 p-4 bg-rococo-pink/5 border border-rococo-pink/20 rounded-2xl">
            {isAuthenticated ? (
              <div className="flex items-center gap-3">
                <span className="text-foreground"> {t("about.alreadyLoggedIn")}</span>
                <button onClick={doSignOut} className="px-4 py-2 rounded-lg bg-gradient-to-r from-rococo-pink to-tiffany text-white hover:shadow-lg transition-all text-sm">{t("about.logout")}</button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <span className="text-foreground"> {t("about.loginToComment")} </span>
                <button onClick={doSignIn} className="px-4 py-2 rounded-lg bg-gradient-to-r from-rococo-pink to-tiffany text-white hover:shadow-lg transition-all text-sm">{t("about.login")}</button>
              </div>
            )}
          </div>

          {/* 输入区 */}
          <div className="mb-4">
            <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={3}
              disabled={!isAuthenticated}
              placeholder={isAuthenticated ? t('about.commentPlaceholder') : t('about.loginToCommentFirst')}
              className="w-full rounded-2xl border border-border px-4 py-3 bg-transparent outline-none focus:border-rococo-pink focus:ring-2 focus:ring-rococo-pink/20 resize-none" />
            <div className="mt-2 flex justify-end">
              <button onClick={handlePostMessage}
                disabled={!isAuthenticated || !message.trim()}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-rococo-pink to-tiffany text-white disabled:opacity-40">
                 {t("about.deliver")}
              </button>
            </div>
          </div>

          {/* 留言列表 */}
          <div className="space-y-3 max-h-[360px] overflow-y-auto">
            {messages.length === 0 ? (
              <p className="text-muted-foreground text-sm"> {t("about.noComments")} </p>
            ) : messages.map((msg) => {
                const isMine = currentUserId && msg.userId === currentUserId;
                return (
                  <div key={msg.id} className="border border-border rounded-2xl p-4 bg-white/80 dark:bg-slate-900/70 shadow-sm hover:shadow-lg transition-all">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div>
                        <div className="text-foreground font-semibold text-sm">{msg.user}</div>
                        <div className="text-muted-foreground text-xs">{msg.provider} · {msg.createdAt}</div>
                      </div>
                      {isMine && (
                        <button
                          onClick={() => handleDeleteMessage(msg.id)}
                          className="ml-2 px-2 py-1 text-xs rounded bg-rococo-pink text-white hover:bg-rococo-pink-deep transition-all"
                          title="删除我的留言"
                        >
                          {t("about.delete")}

                        </button>
                      )}
                    </div>
                    <p className="text-foreground text-sm leading-relaxed">{msg.text}</p>
                  </div>
                );
              })}
          </div>
        </div>
      </motion.section>

      {/* ── CTA ── */}
      <motion.section initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <LaceFrame>
          <div className="bg-gradient-to-br from-rococo-pink/[0.06] via-card to-tiffany/[0.06] border border-rococo-pink/15 rounded-3xl p-8 text-center relative overflow-hidden">
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-rococo-pink/10 rounded-full blur-[50px]" />
            <div className="absolute -bottom-10 -left-10 w-28 h-28 bg-tiffany/10 rounded-full blur-[40px]" />
            <div className="relative">
              <Heart className="w-8 h-8 text-rococo-pink mx-auto mb-4" />
              <h2 className="text-foreground mb-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: 22 }}>{t("about.thanks")}</h2>
              <LaceBorder className="w-48 h-3 mx-auto mb-4" variant="mixed" />
              <p className="text-muted-foreground mb-6 max-w-md mx-auto" style={{ fontSize: 14, lineHeight: 1.7 }}>{t("about.thanksDesc")}</p>
              <div className="flex items-center justify-center gap-3">
                <motion.a href="mailto:alex@example.com" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-rococo-pink to-tiffany text-white rounded-xl shadow-lg shadow-rococo-pink/15 hover:opacity-90 transition-opacity" style={{ fontSize: 14 }}>
                  <Mail className="w-4 h-4" /> {t("about.sendEmail")}
                </motion.a>
                <Link to="/works">
                  <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                    className="flex items-center gap-2 px-6 py-2.5 bg-card border border-border text-foreground rounded-xl hover:border-rococo-pink/30 transition-all" style={{ fontSize: 14 }}>
                    {t("about.viewWorks")} <ChevronRight className="w-4 h-4" />
                  </motion.button>
                </Link>
              </div>
            </div>
          </div>
        </LaceFrame>
      </motion.section>
    </div>
  );
}