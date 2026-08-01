import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  BookOpen, Globe, ExternalLink, Star, Tag, Layers,
  Code2, Server, Brain, Wrench, ChevronRight, Sparkles,
  Rss, User2,
} from "lucide-react";
import { useI18n } from "./I18nProvider";

/* ── 自学资料数据 ── */
interface Resource {
  id: string;
  title: string;
  description: string;
  url: string;
  category: string;
  tags: string[];
  difficulty: "入门" | "进阶" | "高级";
  type: "文档" | "视频" | "书籍" | "课程" | "工具" | "开源项目";
  rating: number; // 1-5
  free: boolean;
  note?: string;
}

const RESOURCE_CATEGORIES = ["全部", "前端", "后端", "AI/ML", "DevOps", "通用"];

const RESOURCES: Resource[] = [
  {
    id: "r1",
    title: "React 官方文档 (react.dev)",
    description: "React 18+ 全新官方文档，交互式教程、详细的 API 参考和最佳实践指南。学 React 的第一站。",
    url: "https://react.dev",
    category: "前端",
    tags: ["React", "官方文档"],
    difficulty: "入门",
    type: "文档",
    rating: 5,
    free: true,
    note: "新版文档以函数组件和 Hooks 为核心，质量极高",
  },
  {
    id: "r2",
    title: "TypeScript Deep Dive",
    description: "深入理解 TypeScript 的免费在线书籍，覆盖从基础到高级类型体操的所有知识点。",
    url: "https://basarat.gitbook.io/typescript",
    category: "前端",
    tags: ["TypeScript", "书籍"],
    difficulty: "进阶",
    type: "书籍",
    rating: 5,
    free: true,
  },
  {
    id: "r3",
    title: "Full Stack Open (赫尔辛基大学)",
    description: "赫尔辛基大学出品的全栈开发课程，涵盖 React、Node.js、GraphQL、TypeScript、Docker 等。",
    url: "https://fullstackopen.com",
    category: "通用",
    tags: ["React", "Node.js", "GraphQL", "全栈"],
    difficulty: "进阶",
    type: "课程",
    rating: 5,
    free: true,
    note: "最推荐的免费全栈课程之一，作业质量很高",
  },
  {
    id: "r4",
    title: "Designing Data-Intensive Applications (DDIA)",
    description: "数据密集型应用设计 — 理解分布式系统、数据库、消息队列等基础设施的必读经典。",
    url: "https://dataintensive.net",
    category: "后端",
    tags: ["分布式系统", "数据库", "架构"],
    difficulty: "高级",
    type: "书籍",
    rating: 5,
    free: false,
    note: "后端工程师必读，即使不做分布式也值得一读",
  },
  {
    id: "r5",
    title: "CS 自学指南 (csdiy.wiki)",
    description: "北大学生整理的计算机自学路线，包含每门课的推荐教材、视频和作业资源。",
    url: "https://csdiy.wiki",
    category: "通用",
    tags: ["计算机基础", "自学路线"],
    difficulty: "入门",
    type: "课程",
    rating: 5,
    free: true,
    note: "中文社区最好的 CS 自学资源聚合",
  },
  {
    id: "r6",
    title: "fast.ai — Practical Deep Learning",
    description: "从实践出发的深度学习课程，用 PyTorch 和 fastai 库，适合有编程基础但没有 ML 背景的开发者。",
    url: "https://fast.ai",
    category: "AI/ML",
    tags: ["深度学习", "PyTorch", "Python"],
    difficulty: "进阶",
    type: "课程",
    rating: 5,
    free: true,
  },
  {
    id: "r7",
    title: "The Missing Semester (MIT)",
    description: "MIT 出品的「计算机教育中缺失的一课」，教你命令行、Git、Vim、调试等实用工具技能。",
    url: "https://missing.csail.mit.edu",
    category: "DevOps",
    tags: ["命令行", "Git", "工具"],
    difficulty: "入门",
    type: "课程",
    rating: 4,
    free: true,
  },
  {
    id: "r8",
    title: "Patterns.dev",
    description: "现代 Web 开发设计模式，涵盖渲染模式、组件模式、性能优化模式等，附带交互式可视化。",
    url: "https://patterns.dev",
    category: "前端",
    tags: ["设计模式", "React", "性能优化"],
    difficulty: "进阶",
    type: "文档",
    rating: 4,
    free: true,
  },
  {
    id: "r9",
    title: "Kubernetes 官方教程",
    description: "K8s 官方交互式教程，从创建集群到部署应用一步步上手，配合 Minikube 实操。",
    url: "https://kubernetes.io/docs/tutorials",
    category: "DevOps",
    tags: ["Kubernetes", "Docker", "容器"],
    difficulty: "进阶",
    type: "文档",
    rating: 4,
    free: true,
  },
  {
    id: "r10",
    title: "Roadmap.sh",
    description: "开发者学习路线图，包含前端、后端、DevOps、AI 等方向的完整技能树和推荐资源。",
    url: "https://roadmap.sh",
    category: "通用",
    tags: ["学习路线", "技能树"],
    difficulty: "入门",
    type: "工具",
    rating: 4,
    free: true,
    note: "不确定下一步学什么的时候看看这个",
  },
];

/* ── 推荐博客数据 ── */
interface Blog {
  id: string;
  name: string;
  author: string;
  description: string;
  url: string;
  avatar: string; // emoji fallback
  tags: string[];
  language: "中文" | "English" | "中/英";
  highlight?: string;
}

const BLOGS: Blog[] = [
  {
    id: "b1",
    name: "Dan Abramov — overreacted.io",
    author: "Dan Abramov",
    description: "React 核心团队成员，文章深入浅出，每篇都值得反复阅读。对 React 心智模型和 JS 底层原理的解读堪称教科书级别。",
    url: "https://overreacted.io",
    avatar: "🧑‍💻",
    tags: ["React", "JavaScript", "思维模型"],
    language: "English",
    highlight: "「A Complete Guide to useEffect」是我读过最好的 React 文章",
  },
  {
    id: "b2",
    name: "Josh W Comeau",
    author: "Josh W Comeau",
    description: "交互式教程风格的博客，CSS 和 React 文章配合动画演示，学习体验极佳。",
    url: "https://joshwcomeau.com",
    avatar: "✨",
    tags: ["CSS", "React", "动画", "交互式"],
    language: "English",
    highlight: "他的 CSS 教程改变了我对 CSS 的认知",
  },
  {
    id: "b3",
    name: "阮一峰的网络日志",
    author: "阮一峰",
    description: "中文技术社区最有影响力的博客之一，每周科技爱好者周刊是关注前沿技术的好渠道。",
    url: "https://ruanyifeng.com/blog",
    avatar: "📝",
    tags: ["JavaScript", "技术周刊", "入门友好"],
    language: "中文",
    highlight: "科技爱好者周刊已连载数百期",
  },
  {
    id: "b4",
    name: "Kent C. Dodds",
    author: "Kent C. Dodds",
    description: "Testing Library 作者，专注于 React 最佳实践和测试策略。EpicWeb.dev 的创建者。",
    url: "https://kentcdodds.com/blog",
    avatar: "🧪",
    tags: ["React", "测试", "最佳实践"],
    language: "English",
    highlight: "「Write tests. Not too many. Mostly integration.」",
  },
  {
    id: "b5",
    name: "antfu.me",
    author: "Anthony Fu",
    description: "Vue/Vite 核心团队成员，开源狂人。博客分享了大量关于开发体验（DX）和工具链的思考。",
    url: "https://antfu.me",
    avatar: "⚡",
    tags: ["Vue", "Vite", "开源", "DX"],
    language: "中/英",
    highlight: "他的开源项目几乎涵盖了前端开发的方方面面",
  },
  {
    id: "b6",
    name: "Lil'Log — Lilian Weng",
    author: "Lilian Weng",
    description: "OpenAI 安全研究负责人的个人博客，对 LLM、强化学习等 AI 前沿论文的综述文章质量极高。",
    url: "https://lilianweng.github.io",
    avatar: "🤖",
    tags: ["AI/ML", "深度学习", "论文综述"],
    language: "English",
    highlight: "AI 领域论文综述的天花板",
  },
  {
    id: "b7",
    name: "酷壳 — CoolShell",
    author: "陈皓 (左耳朵耗子)",
    description: "涵盖编程技术、架构设计、职业发展等话题的经典技术博客，文章有深度且观点犀利。",
    url: "https://coolshell.cn",
    avatar: "🐚",
    tags: ["架构", "编程思想", "职业发展"],
    language: "中文",
    highlight: "虽然已停更，但每篇文章仍值得反复品读",
  },
  {
    id: "b8",
    name: "Martin Fowler",
    author: "Martin Fowler",
    description: "软件工程领域的教父级人物，关于重构、架构模式、敏捷开发的文章是工程师必读。",
    url: "https://martinfowler.com",
    avatar: "🏛️",
    tags: ["架构", "重构", "设计模式"],
    language: "English",
    highlight: "经典永不过时",
  },
];

/* ── 难度标签颜色 ── */
function difficultyColor(d: string) {
  if (d === "入门") return "bg-tiffany/12 text-tiffany-deep dark:text-tiffany border-tiffany/15";
  if (d === "进阶") return "bg-rococo-pink/12 text-rococo-pink-deep border-rococo-pink/15";
  return "bg-rococo-lavender/12 text-rococo-lavender border-rococo-lavender/15";
}

function typeIcon(t: string) {
  switch (t) {
    case "文档": return BookOpen;
    case "视频": return Globe;
    case "书籍": return BookOpen;
    case "课程": return Layers;
    case "工具": return Wrench;
    case "开源项目": return Code2;
    default: return BookOpen;
  }
}

/* ── Component ── */
export default function ResourcesPage() {
  const [tab, setTab] = useState<"resources" | "blogs">("resources");
  const [resCat, setResCat] = useState("全部");
  const { t } = useI18n();

  const filteredRes = RESOURCES.filter(r => resCat === "全部" || r.category === resCat);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8">
      <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-foreground mb-1" style={{ fontFamily: "'Playfair Display', 'Noto Serif SC', serif" }}>{t("resources.title")}</h1>
        <p className="text-muted-foreground mb-8" style={{ fontSize: 14 }}>{t("resources.subtitle")}</p>
      </motion.div>

      {/* Tabs */}
      <div className="flex gap-1.5 bg-card border border-border rounded-2xl p-1.5 mb-8 w-fit">
        {[
          { key: "resources" as const, label: t("resources.selfStudy"), icon: BookOpen },
          { key: "blogs" as const, label: t("resources.blogs"), icon: Rss },
        ].map(({ key, label, icon: Icon }) => (
          <motion.button key={key} whileTap={{ scale: 0.97 }} onClick={() => setTab(key)}
            className={`relative flex items-center gap-1.5 px-5 py-2 rounded-xl transition-all duration-300 ${
              tab === key ? "text-white shadow-md" : "text-muted-foreground hover:text-foreground"
            }`} style={{ fontSize: 14 }}>
            {tab === key && (
              <motion.div layoutId="resTabBg" className="absolute inset-0 bg-gradient-to-r from-rococo-pink to-tiffany rounded-xl"
                transition={{ type: "spring", stiffness: 400, damping: 30 }} />
            )}
            <span className="relative z-10 flex items-center gap-1.5"><Icon className="w-4 h-4" />{label}</span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {tab === "resources" ? (
          <motion.div key="resources" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.25 }}>
            {/* Category filter */}
            <div className="flex gap-2 overflow-x-auto pb-3 mb-6 scrollbar-hide">
              {RESOURCE_CATEGORIES.map(cat => (
                <motion.button key={cat} whileTap={{ scale: 0.95 }} onClick={() => setResCat(cat)}
                  className={`px-4 py-1.5 rounded-full whitespace-nowrap transition-all duration-300 border ${
                    resCat === cat
                      ? "bg-gradient-to-r from-rococo-pink to-tiffany text-white border-transparent shadow-md shadow-rococo-pink/15"
                      : "bg-card text-muted-foreground border-border hover:border-rococo-pink/30 hover:text-foreground"
                  }`} style={{ fontSize: 13 }}>
                  {cat}
                </motion.button>
              ))}
            </div>

            {/* Resources grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredRes.map((r, i) => {
                const TypeIcon = typeIcon(r.type);
                return (
                  <motion.a key={r.id} href={r.url} target="_blank" rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                    className="group bg-card border border-border rounded-3xl p-5 sm:p-6 hover:shadow-xl hover:shadow-rococo-pink/8 hover:border-rococo-pink/25 transition-all duration-500 block">
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="flex items-center gap-2 min-w-0">
                        <div className="w-9 h-9 shrink-0 rounded-xl bg-gradient-to-br from-rococo-pink/10 to-tiffany/10 flex items-center justify-center">
                          <TypeIcon className="w-4.5 h-4.5 text-rococo-pink-deep dark:text-rococo-pink" />
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-foreground group-hover:text-rococo-pink-deep transition-colors truncate" style={{ fontFamily: "'Playfair Display', 'Noto Serif SC', serif", fontSize: 15 }}>
                            {r.title}
                          </h3>
                          <div className="flex items-center gap-2 mt-0.5">
                            <span className={`px-2 py-0.5 rounded-full border ${difficultyColor(r.difficulty)}`} style={{ fontSize: 10 }}>{r.difficulty}</span>
                            <span className="text-muted-foreground" style={{ fontSize: 11 }}>{r.type}</span>
                            {r.free && <span className="text-tiffany" style={{ fontSize: 11 }}>免费</span>}
                          </div>
                        </div>
                      </div>
                      <ExternalLink className="w-4 h-4 shrink-0 text-muted-foreground group-hover:text-rococo-pink transition-colors mt-1 opacity-0 group-hover:opacity-100" />
                    </div>
                    <p className="text-muted-foreground mb-3" style={{ fontSize: 13, lineHeight: 1.7 }}>{r.description}</p>
                    {r.note && (
                      <div className="flex items-start gap-1.5 mb-3 p-2.5 bg-rococo-gold/[0.06] border border-rococo-gold/10 rounded-xl">
                        <Sparkles className="w-3.5 h-3.5 text-rococo-gold shrink-0 mt-0.5" />
                        <span className="text-foreground" style={{ fontSize: 12 }}>{r.note}</span>
                      </div>
                    )}
                    <div className="flex items-center justify-between">
                      <div className="flex flex-wrap gap-1.5">
                        {r.tags.slice(0, 3).map(tag => (
                          <span key={tag} className="px-2 py-0.5 bg-rococo-pink/[0.06] text-muted-foreground rounded-full" style={{ fontSize: 10 }}>#{tag}</span>
                        ))}
                      </div>
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: 5 }).map((_, j) => (
                          <Star key={j} className={`w-3 h-3 ${j < r.rating ? "fill-rococo-gold text-rococo-gold" : "text-border"}`} />
                        ))}
                      </div>
                    </div>
                  </motion.a>
                );
              })}
            </div>
          </motion.div>
        ) : (
          <motion.div key="blogs" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.25 }}>
            <div className="space-y-4">
              {BLOGS.map((blog, i) => (
                <motion.a key={blog.id} href={blog.url} target="_blank" rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
                  className="group flex flex-col sm:flex-row gap-5 bg-card border border-border rounded-3xl p-5 sm:p-6 hover:shadow-xl hover:shadow-tiffany/8 hover:border-tiffany/25 transition-all duration-500 block">
                  {/* Avatar */}
                  <div className="w-16 h-16 shrink-0 rounded-2xl bg-gradient-to-br from-rococo-pink/10 via-card to-tiffany/10 border border-border flex items-center justify-center shadow-sm group-hover:shadow-md group-hover:scale-105 transition-all duration-500">
                    <span style={{ fontSize: 30 }}>{blog.avatar}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-foreground group-hover:text-tiffany-deep dark:group-hover:text-tiffany transition-colors" style={{ fontFamily: "'Playfair Display', 'Noto Serif SC', serif" }}>
                          {blog.name}
                        </h3>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="flex items-center gap-1 text-muted-foreground" style={{ fontSize: 12 }}>
                            <User2 className="w-3 h-3" />{blog.author}
                          </span>
                          <span className={`px-2 py-0.5 rounded-full border ${
                            blog.language === "中文" ? "bg-rococo-pink/10 text-rococo-pink-deep border-rococo-pink/15" :
                            blog.language === "English" ? "bg-tiffany/10 text-tiffany-deep border-tiffany/15" :
                            "bg-rococo-lavender/10 text-rococo-lavender border-rococo-lavender/15"
                          }`} style={{ fontSize: 10 }}>{blog.language}</span>
                        </div>
                      </div>
                      <ExternalLink className="w-4 h-4 shrink-0 text-muted-foreground group-hover:text-tiffany transition-colors opacity-0 group-hover:opacity-100" />
                    </div>
                    <p className="text-muted-foreground mt-2.5 mb-3" style={{ fontSize: 13, lineHeight: 1.7 }}>{blog.description}</p>
                    {blog.highlight && (
                      <div className="flex items-start gap-1.5 mb-3 p-2.5 bg-gradient-to-r from-rococo-pink/[0.04] to-tiffany/[0.04] border border-border rounded-xl">
                        <Sparkles className="w-3.5 h-3.5 text-rococo-pink shrink-0 mt-0.5" />
                        <span className="text-foreground italic" style={{ fontSize: 12 }}>{blog.highlight}</span>
                      </div>
                    )}
                    <div className="flex flex-wrap gap-1.5">
                      {blog.tags.map(tag => (
                        <span key={tag} className="px-2 py-0.5 bg-tiffany/[0.06] text-muted-foreground rounded-full" style={{ fontSize: 10 }}>#{tag}</span>
                      ))}
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}