import { Link } from "react-router";
import { motion } from "motion/react";
import { ExternalLink, Github, ChevronRight, Sparkles } from "lucide-react";
import { PROJECTS } from "../data/mock-data";
import { FloatingSparkles, RococoDivider, FloatingRose } from "./RococoDecorations";

export default function WorksPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 relative">
      {/* Decorative elements */}
      <FloatingSparkles count={5} className="opacity-60" />
      <FloatingRose className="absolute top-10 right-8 w-20 h-20 opacity-20 hidden lg:block" delay={0.5} />

      <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-foreground mb-1" style={{ fontFamily: "'Playfair Display', 'Noto Serif SC', serif" }}>作品集</h1>
        <p className="text-muted-foreground mb-4" style={{ fontSize: 14 }}>我参与开发的项目和开源作品</p>
        <RococoDivider className="mb-8" />
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PROJECTS.map((project, i) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, type: "spring", stiffness: 200 }}
          >
            <div className="group bg-card border border-border rounded-3xl overflow-hidden hover:shadow-xl hover:shadow-rococo-pink/8 hover:border-rococo-pink/25 transition-all duration-500">
              {/* Project Image */}
              <div className="aspect-[16/9] overflow-hidden relative">
                <img
                  src={project.coverImage}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-white/80 mb-1" style={{ fontSize: 12 }}>{project.role} · {project.year}</p>
                  <h3 className="text-white" style={{ fontSize: 18, fontFamily: "'Playfair Display', serif" }}>{project.title}</h3>
                </div>
              </div>

              {/* Project Info */}
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-2.5 py-0.5 bg-gradient-to-r from-rococo-pink/10 to-tiffany/10 text-rococo-pink-deep rounded-full border border-rococo-pink/10" style={{ fontSize: 11 }}>
                    {project.role}
                  </span>
                  <span className="text-muted-foreground" style={{ fontSize: 12 }}>{project.year}</span>
                </div>

                <h3 className="text-foreground mb-2 group-hover:text-rococo-pink-deep transition-colors" style={{ fontFamily: "'Playfair Display', 'Noto Serif SC', serif" }}>
                  {project.title}
                </h3>

                <p className="text-muted-foreground mb-4 line-clamp-2" style={{ fontSize: 13 }}>
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.techStack.slice(0, 4).map((tech) => (
                    <span key={tech} className="px-2 py-0.5 bg-rococo-pink/[0.06] text-muted-foreground rounded-full" style={{ fontSize: 10 }}>
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 4 && (
                    <span className="px-2 py-0.5 bg-rococo-pink/[0.06] text-muted-foreground rounded-full" style={{ fontSize: 10 }}>
                      +{project.techStack.length - 4}
                    </span>
                  )}
                </div>

                {/* Highlights */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.highlights.slice(0, 2).map((highlight) => (
                    <div key={highlight} className="flex items-center gap-1 px-2 py-1 bg-gradient-to-r from-rococo-pink/[0.05] to-tiffany/[0.05] border border-border rounded-lg">
                      <Sparkles className="w-3 h-3 text-rococo-pink shrink-0" />
                      <span className="text-foreground" style={{ fontSize: 11 }}>{highlight}</span>
                    </div>
                  ))}
                </div>

                {/* Links */}
                <div className="flex items-center justify-between">
                  <div className="flex gap-2">
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 text-sm bg-gradient-to-r from-rococo-pink to-tiffany text-white rounded-lg hover:shadow-md transition-all"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        项目
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 text-sm border border-border rounded-lg hover:border-rococo-pink/50 transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                        代码
                      </a>
                    )}
                  </div>

                  <Link
                    to={`/work/${project.id}`}
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-sm text-rococo-pink hover:text-rococo-pink-deep border border-rococo-pink/30 rounded-lg hover:border-rococo-pink/60 transition-colors"
                  >
                    查看详情
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}