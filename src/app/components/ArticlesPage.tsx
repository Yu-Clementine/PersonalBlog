import { useState, useMemo, useEffect } from 'react';
import { useI18n } from "./I18nProvider";
import { Link, useSearchParams } from 'react-router';
import { motion } from 'motion/react';
import { Clock, Feather } from 'lucide-react';
import { articleList } from '../data/mock-data';
import { FloatingSparkles, RococoDivider } from './RococoDecorations';

interface ArticleItem {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: number;
  tags: string[];
  coverImage: string;
  contentUrl: string;
  summary?: string;
}

export default function ArticlesPage() {
  const { t } = useI18n();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || t("articles.all");
  const initialTags = useMemo(() => {
    const value = searchParams.get('tags');
    return value ? value.split(',').filter(Boolean) : [];
  }, [searchParams]);

  const [category, setCategory] = useState(initialCategory);
  const [selectedTags, setSelectedTags] = useState<string[]>(initialTags);
  const [articleCovers, setArticleCovers] = useState<Record<string, string>>({});

  const categoryList = useMemo(() => {
    return [t("articles.all"), ...Array.from(new Set(articleList.map((item) => item.category)))];
  }, [t]);

  const tagList = useMemo(() => {
    return Array.from(new Set(articleList.flatMap((item) => item.tags)));
  }, []);

  const filtered = useMemo(() => {
    // categoryList[0] 永远是“全部”/All
    return articleList.filter((a) => {
      if (category !== categoryList[0] && a.category !== category) return false;
      if (selectedTags.length > 0 && !selectedTags.every((tag) => a.tags.includes(tag))) return false;
      return true;
    });
  }, [category, selectedTags, categoryList]);

  // Extract first images from all articles
  useEffect(() => {
    const extractCovers = async () => {
      const covers: Record<string, string> = {};
      for (const article of articleList) {
        if (article.contentUrl) {
          try {
            const response = await fetch(article.contentUrl);
            if (response.ok) {
              const text = await response.text();
              const imageMatch = text.match(/!\[.*?\]\((.*?)\)/);
              if (imageMatch && imageMatch[1]) {
                covers[article.id] = imageMatch[1];
              }
            }
          } catch (error) {
            console.warn(`Failed to extract cover for article ${article.id}:`, error);
          }
        }
      }
      setArticleCovers(covers);
    };

    extractCovers();
  }, []);

  useEffect(() => {
    const params = new URLSearchParams();
    if (category && category !== categoryList[0]) {
      params.set('category', category);
    }
    if (selectedTags.length > 0) {
      params.set('tags', selectedTags.join(','));
    }
    setSearchParams(params);
  }, [category, selectedTags, setSearchParams, categoryList]);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 relative">
      <FloatingSparkles count={4} className="opacity-60" />

      <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
        <h1
          className="text-foreground mb-1"
          style={{ fontFamily: "'Playfair Display', 'Noto Serif SC', serif" }}
        >
          {t("articles.title")}
        </h1>
        <p className="text-muted-foreground mb-4" style={{ fontSize: 14 }}>
          {t('articles.subtitle')}
        </p>
        <RococoDivider className="mb-6" />
      </motion.div>

      <div className="mb-8">
        <div className="flex items-center justify-between mb-3">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide">
            {categoryList.map((cat) => (
              <motion.button
                key={cat}
                whileTap={{ scale: 0.95 }}
                onClick={() => setCategory(cat)}
                className={`px-4 py-1.5 rounded-full whitespace-nowrap transition-all duration-300 border ${
                  category === cat
                    ? 'bg-gradient-to-r from-rococo-pink to-tiffany text-white border-transparent shadow-md shadow-rococo-pink/15'
                    : 'bg-card text-muted-foreground border-border hover:border-rococo-pink/30 hover:text-foreground'
                }`}
                style={{ fontSize: 13 }}
              >
                {cat}
              </motion.button>
            ))}
          </div>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              setCategory(t('articles.all'));
              setSelectedTags([]);
            }}
            className="px-3 py-1.5 rounded-lg text-sm bg-rococo-pink/10 text-rococo-pink hover:bg-rococo-pink/20 transition"
          >
            {t("articles.reset")}
          </motion.button>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {tagList.map((tag) => {
            const isSelected = selectedTags.includes(tag);
            return (
              <motion.button
                key={tag}
                whileTap={{ scale: 0.9 }}
                onClick={() => {
                  setSelectedTags((prev) =>
                    prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
                  );
                }}
                className={`px-2.5 py-1 rounded-full transition-all ${
                  isSelected
                    ? 'bg-gradient-to-r from-rococo-pink to-tiffany text-white shadow-sm'
                    : 'bg-rococo-pink/[0.06] text-muted-foreground hover:bg-rococo-pink/15 hover:text-rococo-pink-deep'
                }`}
                style={{ fontSize: 11 }}
              >
                {tag}
              </motion.button>
            );
          })}
        </div>
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-4 text-sm">
        <span>{t("articles.category")}{category}</span>
        {selectedTags.length > 0 && <span>{t("articles.tags")}{selectedTags.join('、')}</span>}
        <span className="text-muted-foreground">{t("articles.count", { count: filtered.length })}</span>
      </div>

      <div className="space-y-4">
        {filtered.map((a, i) => (
          <motion.div
            key={a.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
          >
            <Link
              to={`/article/${a.id}`}
              className="group flex flex-col sm:flex-row gap-5 bg-card border border-border rounded-3xl p-4 sm:p-5 hover:shadow-xl hover:shadow-rococo-pink/8 hover:border-rococo-pink/25 transition-all duration-500"
            >
              <div className="sm:w-56 md:w-64 shrink-0 aspect-[16/9] sm:aspect-auto sm:h-40 rounded-2xl overflow-hidden">
                <img
                  src={articleCovers[a.id] || a.coverImage}
                  alt={a.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="flex-1 min-w-0 py-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2.5 py-0.5 bg-gradient-to-r from-rococo-pink/10 to-tiffany/10 text-rococo-pink-deep rounded-full border border-rococo-pink/10" style={{ fontSize: 11 }}>
                      {a.category}
                    </span>
                    <span className="text-muted-foreground" style={{ fontSize: 12 }}>
                      {a.date}
                    </span>
                  </div>
                  <h3 className="text-foreground group-hover:text-rococo-pink-deep transition-colors line-clamp-1 mb-1.5" style={{ fontFamily: "'Playfair Display', 'Noto Serif SC', serif" }}>
                    {a.title}
                  </h3>
                  <p className="text-muted-foreground line-clamp-2" style={{ fontSize: 13 }}>
                    {a.summary ?? t("articles.noSummary")}
                  </p>
                </div>
                <div className="flex items-center justify-between mt-3">
                  <div className="flex flex-wrap gap-1.5">
                    {a.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="px-2 py-0.5 bg-rococo-pink/[0.06] text-muted-foreground rounded-full" style={{ fontSize: 10 }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="flex items-center gap-1 text-muted-foreground shrink-0" style={{ fontSize: 12 }}>
                    <Clock className="w-3.5 h-3.5" />
                    {a.readTime} {t("articles.minRead")}
                  </span>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      {filtered.length === 0 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
          <Feather className="w-12 h-12 text-rococo-pink/20 mx-auto mb-4" />
          <p className="text-muted-foreground mb-2">{t('articles.noMatch')}</p>
          <button
            onClick={() => {
              setCategory(t("articles.all"));
              setSelectedTags([]);
            }}
            className="text-rococo-pink hover:text-rococo-pink-deep underline underline-offset-4 transition-colors"
          >
            {t("articles.clearFilter")}
          </button>
        </motion.div>
      )}
    </div>
  );
}
