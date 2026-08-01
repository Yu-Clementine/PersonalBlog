import { useState, useEffect, useMemo } from "react";
import { useParams, Link } from "react-router";
import { motion } from "motion/react";
import ReactMarkdown from "react-markdown";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import { PROJECTS } from "../data/mock-data";
import { useI18n } from "./I18nProvider";

interface ProjectItem {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  techStack: string[];
  coverImage: string;
  role: string;
  year: string;
  link?: string;
  github?: string;
  highlights: string[];
  contentUrl?: string;
}

export default function WorkDetail() {
  const { t } = useI18n();
  const { id } = useParams();
  const [markdownContent, setMarkdownContent] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // 页面加载时滚动到顶部
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  // Find the project by id
  const project = useMemo(
    () => PROJECTS.find((p) => p.id === id),
    [id],
  );

  // Fetch markdown content
  useEffect(() => {
    if (!project || !project.contentUrl) {
      setMarkdownContent("");
      return;
    }

    const fetchMarkdown = async () => {
      if (!project.contentUrl) return;

      try {
        setIsLoading(true);
        setError(null);
        const response = await fetch(project.contentUrl);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const text = await response.text();
        setMarkdownContent(text);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load project content");
        console.error("Error fetching markdown:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMarkdown();
  }, [project]);

  if (!project) {
    return (
      <div className="mx-auto max-w-4xl px-4 sm:px-6 py-8">
        <Link
          to="/works"
          className="inline-flex items-center gap-2 px-4 py-2 mb-6 text-rococo-pink hover:text-rococo-pink-deep transition-colors border border-rococo-pink/30 rounded-lg hover:border-rococo-pink/60"
        >
          <ArrowLeft className="w-4 h-4" />
          
          {t("workDetail.backToList")}

        </Link>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-20"
        >
          <p className="text-muted-foreground mb-4">{t("workDetail.projectNotFound")}</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-8">
      {/* Back Button */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <Link
          to="/works"
          className="inline-flex items-center gap-2 px-4 py-2 mb-6 text-rococo-pink hover:text-rococo-pink-deep transition-colors border border-rococo-pink/30 rounded-lg hover:border-rococo-pink/60"
        >
          <ArrowLeft className="w-4 h-4" />
          
          {t("workDetail.backToList")}
        </Link>
      </motion.div>

      {/* Project Header */}
      <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <span
              className="px-3 py-1 bg-gradient-to-r from-rococo-pink/10 to-tiffany/10 text-rococo-pink-deep rounded-full border border-rococo-pink/10"
              style={{ fontSize: 12 }}
            >
              {project.role} · {project.year}
            </span>
          </div>
          <h1
            className="text-foreground mb-3"
            style={{
              fontFamily: "'Playfair Display', 'Noto Serif SC', serif",
              fontSize: 32,
            }}
          >
            {project.title}
          </h1>
          <p className="text-muted-foreground mb-4" style={{ fontSize: 16 }}>
            {project.description}
          </p>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-2 mb-4">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 bg-rococo-pink/[0.06] text-muted-foreground rounded-full"
                style={{ fontSize: 12 }}
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Links */}
          <div className="flex gap-3">
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-sm bg-gradient-to-r from-rococo-pink to-tiffany text-white rounded-lg hover:shadow-lg transition-all"
              >
                <ExternalLink className="w-4 h-4" />
                
                {t("workDetail.viewProject")}
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-sm border border-border rounded-lg hover:border-rococo-pink/50 transition-colors"
              >
                <Github className="w-4 h-4" />
                GitHub
              </a>
            )}
          </div>
        </div>
      </motion.div>

      {/* Project Content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-card border border-border rounded-3xl p-6 sm:p-8 mb-8"
      >
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <p className="text-muted-foreground">{t("workDetail.loading")}</p>
          </div>
        ) : error ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-8"
          >
            <p className="text-red-500 mb-2">{t("workDetail.loadFailed")} {error}</p>
            <button
              onClick={() => {
                setIsLoading(true);
                setError(null);
                if (project.contentUrl) {
                  fetch(project.contentUrl)
                    .then((res) => {
                      if (!res.ok) throw new Error(`Status ${res.status}`);
                      return res.text();
                    })
                    .then((text) => {
                      setMarkdownContent(text);
                      setIsLoading(false);
                    })
                    .catch((err) => {
                      setError(err.message);
                      setIsLoading(false);
                    });
                }
              }}
              className="text-rococo-pink hover:text-rococo-pink-deep underline underline-offset-4 transition-colors"
            >
              {t("workDetail.retry")}
            </button>
          </motion.div>
        ) : markdownContent ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="prose prose-invert max-w-none dark:prose-invert text-foreground
              [&_h1]:text-3xl [&_h2]:text-2xl [&_h3]:text-xl [&_h4]:text-lg
              [&_h1]:mb-5 [&_h2]:mb-4 [&_h3]:mb-3 [&_h4]:mb-2
              [&_h1]:mt-6 [&_h2]:mt-5 [&_h3]:mt-4
              [&_p]:mb-4 [&_p]:leading-7
              [&_ul]:mb-4 [&_ol]:mb-4 [&_li]:mb-2
              [&_a]:text-rococo-pink [&_a]:hover:text-rococo-pink-deep [&_a]:underline [&_a]:underline-offset-2
              [&_strong]:text-foreground [&_strong]:font-semibold
              [&_em]:text-foreground/80
              [&_code]:bg-rococo-pink/10 [&_code]:text-rococo-pink-deep [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_code]:text-sm [&_code]:font-mono
              [&_pre]:bg-slate-950 [&_pre]:border [&_pre]:border-slate-700 [&_pre]:rounded-lg [&_pre]:p-4 [&_pre]:overflow-x-auto [&_pre]:mb-4
              [&_pre_code]:bg-transparent [&_pre_code]:text-slate-200 [&_pre_code]:p-0 [&_pre_code]:text-sm
              [&_blockquote]:border-l-4 [&_blockquote]:border-rococo-pink [&_blockquote]:pl-4 [&_blockquote]:py-2 [&_blockquote]:text-muted-foreground [&_blockquote]:italic [&_blockquote]:mb-4
              [&_table]:border-collapse [&_table]:w-full [&_table]:mb-4
              [&_th]:border [&_th]:border-border [&_th]:px-4 [&_th]:py-2 [&_th]:text-left [&_th]:bg-rococo-pink/5
              [&_td]:border [&_td]:border-border [&_td]:px-4 [&_td]:py-2
              [&_hr]:border-t [&_hr]:border-border [&_hr]:my-6"
          >
            <ReactMarkdown
              components={{
                img: ({ src, alt, ...props }) => (
                  <img
                    src={src}
                    alt={alt}
                    className="max-w-full h-auto rounded-xl mb-6 mx-auto block"
                    {...props}
                  />
                ),
              }}
            >
              {markdownContent}
            </ReactMarkdown>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-12"
          >
            <p className="text-muted-foreground">{t("workDetail.noContent")}</p>
          </motion.div>
        )}
      </motion.div>

      {/* Back Button at Bottom */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <Link
          to="/works"
          className="inline-flex items-center gap-2 px-4 py-2 text-rococo-pink hover:text-rococo-pink-deep transition-colors border border-rococo-pink/30 rounded-lg hover:border-rococo-pink/60"
        >
          <ArrowLeft className="w-4 h-4" />
          {t("workDetail.backToList")}
        </Link>
      </motion.div>
    </div>
  );
}