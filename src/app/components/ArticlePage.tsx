import { useState } from "react";
import { useParams, Link } from "react-router";
import { motion } from "motion/react";
import ReactMarkdown from "react-markdown";
import { Heart, ArrowLeft, Clock, Tag } from "lucide-react";
import { ARTICLES } from "../data/mock-data";
import { useI18n } from "./I18nProvider";

export default function ArticlePage() {
  const { t } = useI18n();
  const { id } = useParams();
  const article = ARTICLES.find((a) => a.id === id) || ARTICLES[0];
  const [liked, setLiked] = useState(false);

  const related = ARTICLES.filter((a) => a.id !== article.id && a.tags.some((t) => article.tags.includes(t))).slice(0, 3);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mx-auto max-w-3xl px-4 sm:px-6 py-8">
      <Link to="/articles" className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-rococo-pink transition-colors mb-6 group" style={{ fontSize: 13 }}>
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> 返回文章列表
      </Link>

      {/* Cover */}
      <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="rounded-3xl overflow-hidden mb-8 aspect-[2/1] shadow-xl shadow-rococo-pink/8">
        <img src={article.coverImage} alt="" className="w-full h-full object-cover" />
      </motion.div>

      {/* Meta */}
      <motion.div initial={{ y: 15, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }} className="mb-8">
        <span className="px-3 py-1 bg-gradient-to-r from-rococo-pink/12 to-tiffany/12 text-rococo-pink-deep rounded-full border border-rococo-pink/12" style={{ fontSize: 12 }}>{article.category}</span>
        <h1 className="mt-4 text-foreground" style={{ fontSize: 30, fontFamily: "'Playfair Display', 'Noto Serif SC', serif" }}>{article.title}</h1>
        <div className="flex flex-wrap items-center gap-4 mt-4 text-muted-foreground" style={{ fontSize: 13 }}>
          <span>{article.createdAt}</span>
          <span className="flex items-center gap-1"><Clock className="w-4 h-4" />{article.readTime} 分钟阅读</span>
        </div>
        <div className="flex flex-wrap gap-2 mt-4">
          {article.tags.map((tag) => (
            <span key={tag} className="flex items-center gap-1 px-2.5 py-1 bg-rococo-pink/[0.06] border border-rococo-pink/10 text-rococo-pink-deep rounded-full" style={{ fontSize: 11 }}>
              <Tag className="w-3 h-3" />{tag}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Content */}
      <article className="prose prose-neutral dark:prose-invert max-w-none mb-12 [&_h1]:text-foreground [&_h2]:text-foreground [&_h3]:text-foreground [&_p]:text-foreground [&_li]:text-foreground [&_strong]:text-foreground [&_code]:bg-rococo-pink/10 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded-lg [&_code]:text-rococo-pink-deep [&_pre]:bg-[#1e1e2e] [&_pre]:rounded-2xl [&_pre]:p-5 [&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_pre_code]:text-inherit [&_blockquote]:border-rococo-pink/40 [&_blockquote]:bg-rococo-pink/[0.04] [&_blockquote]:rounded-r-xl [&_blockquote]:py-1 [&_a]:text-tiffany-deep [&_a]:no-underline [&_a]:border-b [&_a]:border-tiffany/30 [&_h2]:font-[Playfair_Display] [&_h3]:font-[Playfair_Display] [&_table]:border-collapse [&_th]:border [&_th]:border-border [&_th]:px-3 [&_th]:py-2 [&_th]:bg-accent/50 [&_td]:border [&_td]:border-border [&_td]:px-3 [&_td]:py-2">
        <ReactMarkdown>{article.content}</ReactMarkdown>
      </article>

      {/* Like */}
      <div className="flex justify-center mb-14">
        <motion.button
          whileTap={{ scale: 1.3 }}
          onClick={() => setLiked(!liked)}
          className={`flex items-center gap-2 px-8 py-3 rounded-2xl border transition-all duration-300 ${
            liked
              ? "bg-rococo-pink/15 border-rococo-pink/30 text-rococo-pink shadow-md shadow-rococo-pink/10"
              : "bg-card border-border text-muted-foreground hover:border-rococo-pink/30 hover:text-rococo-pink hover:bg-rococo-pink/5"
          }`}
          style={{ fontSize: 15 }}
        >
          <Heart className={`w-5 h-5 ${liked ? "fill-current" : ""}`} />
          {liked ? "已赞" : "赞"} · {article.likes + (liked ? 1 : 0)}
        </motion.button>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="border-t border-border pt-8">
          <h3 className="text-foreground mb-5" style={{ fontFamily: "'Playfair Display', serif" }}>你可能也感兴趣</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {related.map((a, i) => (
              <motion.div key={a.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                <Link to={`/article/${a.id}`} className="group bg-card border border-border rounded-2xl overflow-hidden hover:shadow-lg hover:shadow-rococo-pink/8 hover:border-rococo-pink/20 transition-all block">
                  <div className="aspect-[16/9] overflow-hidden">
                    <img src={a.coverImage} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-4">
                    <p className="text-foreground group-hover:text-rococo-pink-deep transition-colors line-clamp-2" style={{ fontSize: 14, fontFamily: "'Playfair Display', 'Noto Serif SC', serif" }}>{a.title}</p>
                    <p className="text-muted-foreground mt-1" style={{ fontSize: 11 }}>{a.readTime}分钟 · {a.createdAt}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>
      )}
    </motion.div>
  );
}
