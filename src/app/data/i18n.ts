export type Lang = "zh" | "en";

const dict = {
  // ── Nav ──
  "nav.home": { zh: "首页", en: "Home" },
  "nav.articles": { zh: "知识", en: "Articles" },
  "nav.works": { zh: "作品", en: "Works" },
  "nav.resources": { zh: "资源", en: "Resources" },
  "nav.about": { zh: "关于我", en: "About" },

  // ── Home Hero ──
  "home.badge": { zh: "全栈工程师 · React + Node.js + PostgreSQL", en: "Full-Stack Engineer · React + Node.js + PostgreSQL" },
  "home.greeting": { zh: "你好，我是", en: "Hi, I'm" },
  "home.subtitle": {
    zh: "热衷于用技术解决真实问题的开发者。专注于 Web 全栈开发，喜欢探索新技术并将想法变成产品。这里记录了我的技术积累、项目实践和对编程的思考。",
    en: "A developer passionate about solving real problems with technology. Focused on full-stack web development, I love exploring new tech and turning ideas into products. Here you'll find my technical insights, project showcases, and thoughts on programming.",
  },
  "home.viewWorks": { zh: "查看作品", en: "View Works" },
  "home.articles": { zh: "技术文章", en: "Articles" },

  // ── Home Sections ──
  "home.frontend": { zh: "前端开发", en: "Frontend" },
  "home.frontendDesc": { zh: "React / Next.js / TypeScript / Vue 3 / Tailwind CSS", en: "React / Next.js / TypeScript / Vue 3 / Tailwind CSS" },
  "home.backend": { zh: "后端开发", en: "Backend" },
  "home.backendDesc": { zh: "Node.js / Express / Fastify / Python / FastAPI / REST & GraphQL", en: "Node.js / Express / Fastify / Python / FastAPI / REST & GraphQL" },
  "home.infra": { zh: "基础设施", en: "Infrastructure" },
  "home.infraDesc": { zh: "PostgreSQL / Redis / MongoDB / Docker / K8s / AWS / CI·CD", en: "PostgreSQL / Redis / MongoDB / Docker / K8s / AWS / CI·CD" },
  "home.recentArticles": { zh: "近期文章", en: "Recent Articles" },
  "home.allArticles": { zh: "全部文章", en: "All Articles" },
  "home.featuredWorks": { zh: "精选作品", en: "Featured Works" },
  "home.allWorks": { zh: "全部作品", en: "All Works" },
  "home.coreSkills": { zh: "核心技能", en: "Core Skills" },
  "home.fullSkills": { zh: "查看完整技能栈", en: "View All Skills" },
  "home.ctaTitle": { zh: "期待与你合作", en: "Let's Work Together" },
  "home.ctaDesc": {
    zh: "如果你正在寻找一位热爱技术、注重代码质量、善于沟通的全栈工程师，欢迎通过以下方式联系我。",
    en: "If you're looking for a passionate, quality-focused, communicative full-stack engineer, feel free to reach out.",
  },
  "home.contactMe": { zh: "联系我", en: "Contact Me" },
  "home.min": { zh: "分钟", en: "min" },

  // ── About ──
  "about.title": { zh: "关于我", en: "About Me" },
  "about.location": { zh: "中国 · 代码爱好者", en: "China · Code enthusiast" },
  "about.bio1": {
    zh: "我是 Clemetine，一名对技术充满热情的代码爱好者。我相信好的代码应该像好的文章一样——清晰、简洁、有表达力。工作中我专注于",
    en: "I'm Clementine, a passionate full-stack developer. I believe great code should read like great prose — clear, concise, and expressive. I specialize in",
  },
  "about.techStack": { zh: "React + Node.js + PostgreSQL", en: "React + Node.js + PostgreSQL" },
  "about.bio1end": { zh: "技术栈，追求高性能和优雅的架构设计。", en: "stack, pursuing high performance and elegant architecture." },
  "about.bio2": {
    zh: "工作之余，我喜欢通过写技术博客来整理思路、分享知识。",
    en: "Outside work, I enjoy writing tech blogs to organize thoughts and share knowledge.",
  },
  "about.values": { zh: "我的工作理念", en: "My Values" },
  "about.detail": { zh: "注重细节", en: "Attention to Detail" },
  "about.detailDesc": { zh: "从代码风格到用户体验，每一个细节都值得被认真对待", en: "From code style to UX, every detail deserves serious care" },
  "about.iterate": { zh: "持续迭代", en: "Continuous Iteration" },
  "about.iterateDesc": { zh: "不追求一步到位，通过快速验证和持续改进来打磨产品", en: "Embracing rapid validation and continuous improvement over perfection" },
  "about.collab": { zh: "高效协作", en: "Effective Collaboration" },
  "about.collabDesc": { zh: "好的代码需要好的沟通，清晰的文档和代码审查是团队效率的基础", en: "Great code needs great communication — clear docs and code reviews are foundational" },
  "about.skills": { zh: "技能栈", en: "Tech Stack" },
  "about.frontendLabel": { zh: "前端", en: "Frontend" },
  "about.backendLabel": { zh: "后端", en: "Backend" },
  "about.devopsLabel": { zh: "DevOps & 工具", en: "DevOps & Tools" },
  "about.experience": { zh: "经历", en: "Experience" },
  "about.life": { zh: "生活中的我", en: "Life Beyond Code" },
  "about.lifeHint": { zh: "点击卡片探索更多故事与视频", en: "Click a card to explore stories & videos" },
  "about.thanks": { zh: "感谢你花时间了解我", en: "Thanks for Getting to Know Me" },
  "about.thanksDesc": { zh: "如果你觉得我们可以一起做些有意思的事情，欢迎随时联系我。", en: "If you think we could build something great together, don't hesitate to reach out." },
  "about.sendEmail": { zh: "发送邮件", en: "Send Email" },
  "about.viewWorks": { zh: "查看作品", en: "View Works" },
  "about.hiker": { zh: "徒步爱好者", en: "Hiking Lover" },
  "about.hikerDesc": { zh: "周末经常去爬山", en: "Weekend mountain hiker" },
  "about.photo": { zh: "摄影", en: "Photography" },
  "about.photoDesc": { zh: "记录生活的美好", en: "Capturing life's beauty" },
  "about.caffeine": { zh: "咖啡因驱动", en: "Caffeine Powered" },
  "about.caffeineDesc": { zh: "一天两杯拿铁", en: "Two lattes a day" },
  "about.learning": { zh: "终身学习", en: "Lifelong Learner" },
  "about.learningDesc": { zh: "每月至少读一本书", en: "At least one book per month" },
  "about.more": { zh: "查看详情", en: "View Details" },
  "about.msgBoard": { zh: "留言墙", en: "Message Board" },
  "about.loginToComment": { zh: "请先登录以留言（如果报错，请返回多刷新几次！！）", en: "Please log in to leave a message (if you encounter an error, please refresh a few times!!)" },
  "about.alreadyLoggedIn": { zh: "已登录", en: "Already logged in" },
  "about.noComments": { zh: "暂无留言，快来抢沙发～", en: "No comments yet, be the first to comment~" },
  "about.delete": { zh: "删除", en: "Delete" },
  "about.commentPlaceholder": { zh: "写下你的留言...", en: "Write your message..." },
  "about.loginToCommentFirst": { zh: "请先登录后留言", en: "Please log in to comment" },
  "about.deliver": { zh: "发表留言", en: "Post Message" },
  "about.logout": { zh: "退出登录", en: "Log Out" },
  "about.login": { zh: "登录", en: "Log In" },
  //Article Detail
  "articleDetail.backToList": { zh: "返回列表", en: "Back to List" },
  "articleDetail.articleNotFound": { zh: "找不到该文章", en: "Article not found" },
  "articleDetail.loading": { zh: "文章加载中...", en: "Loading article..." },
  "articleDetail.loadFailed": { zh: "加载失败:", en: "Load failed:" },  
  "articleDetail.retry": { zh: "重试", en: "Retry" },
  "articleDetail.backToList": { zh: "返回列表", en: "Back to List" },
  "articleDetail.contentNotFound": { zh: "文章链接不存在，无法加载内容。", en: "Article link not found, unable to load content." },


   // ── Articles ──
  "articles.title": { zh: "知识库", en: "Knowledge Base" },
  "articles.subtitle": { zh: "技术文章与学习笔记", en: "Technical articles & learning notes" },
  "articles.all": { zh: "全部", en: "All" },
  "articles.category": { zh: "分类：", en: "Category: " },
  "articles.tags": { zh: "标签：", en: "Tags: " },
  "articles.count": { zh: "{count} 篇文章", en: "{count} articles" },
  "articles.reset": { zh: "重置筛选", en: "Reset Filters" },
  "articles.noSummary": { zh: "暂无简介", en: "No summary available" },
  "articles.noMatch": { zh: "没有找到匹配的文章", en: "No matching articles found" },
  "articles.clearFilter": { zh: "清除筛选", en: "Clear Filters" },
  "articles.minRead": { zh: "分钟阅读", en: "min read" },

  // ── WorkDetail ──
  "workDetail.title": { zh: "项目详情", en: "Project Details" },
  "workDetail.description": { zh: "项目描述", en: "Description" },
  "workDetail technologies": { zh: "使用技术", en: "Technologies Used" },
  "workDetail.role": { zh: "我的角色", en: "My Role" },
  "workDetail.links": { zh: "相关链接", en: "Related Links" },

  // ── Works ──
  "works.title": { zh: "作品集", en: "Portfolio" },
  "works.subtitle": { zh: "我参与和主导的项目", en: "Projects I've built and contributed to" },

  // ── Resources ──
  "resources.title": { zh: "资源", en: "Resources" },
  "resources.subtitle": { zh: "我收藏和推荐的学习资源与优质博客", en: "Curated learning resources & recommended blogs" },
  "resources.selfStudy": { zh: "自学资料", en: "Self-Study" },
  "resources.blogs": { zh: "推荐的个人 Blog", en: "Recommended Blogs" },

  //NotFound
  "notFound.title": { zh: "404 未找到页面", en: "404 Page Not Found" },
  "notFound.description": { zh: "抱歉，您访问的页面不存在或已被移动。", en: "Sorry, the page you are looking for does not exist or has been moved." },
  "notFound.backToHome": { zh: "返回首页", en: "Back to Home" },
  // ── Work Detail ──
  "workDetail.projectNotFound": { zh: "找不到该作品", en: "Project not found" },
  "workDetail.loading": { zh: "作品内容加载中...", en: "Loading project content..." },
  "workDetail.loadFailed": { zh: "加载失败:", en: "Load failed:" },
  "workDetail.retry": { zh: "重试", en: "Retry" },
  "workDetail.noContent": { zh: "暂无详细内容", en: "No detailed content available" },
  "workDetail.backToList": { zh: "返回作品列表", en: "Back to Works" },
  "workDetail.viewProject": { zh: "查看项目", en: "View Project" },
  
  // ── Life Detail ──
  "life.backToAbout": { zh: "返回关于我", en: "Back to About" },
  "life.gallery": { zh: "相册", en: "Gallery" },
  "life.moreLife": { zh: "更多生活", en: "More Stories" },

  // ── Footer ──
  "footer.tagline": { zh: "全栈工程师 · 热爱技术 · 持续学习", en: "Full-Stack Engineer · Tech Enthusiast · Lifelong Learner" },
  "footer.about": { zh: "关于", en: "About" },

  // ── AI Chat ──
  "ai.title": { zh: "AI 助手", en: "AI Assistant" },
  "ai.placeholder": { zh: "问我任何关于 Clementine 的问题...", en: "Ask me anything about Clementine..." },
  "ai.welcome": {
    zh: "你好！我是 Clementine 的 AI 助手。你可以问我关于 Clementine 的技术栈、项目经历、工作理念等任何问题。",
    en: "Hello! I'm Clementine's AI assistant. Feel free to ask me about Clementine's tech stack, projects, work philosophy, or anything else.",
  },

  // ── Logto 回调 ──
  "logto.processingTitle": { zh: "正在处理登录回调...", en: "Processing login callback..." },
  "logto.processing": { zh: "请稍候，登录完成后将自动跳转。", en: "Please wait, you will be redirected after login." },
  "logto.error": { zh: "登录回调失败，正在跳转首页。", en: "Login callback failed, redirecting to home." },
  "logto.working": { zh: "正在完成登录流程...", en: "Completing login process..." },
} as const;

export type I18nKey = keyof typeof dict;

export function t(key: I18nKey, lang: Lang): string {
  return dict[key]?.[lang] ?? key;
}

export default dict;
