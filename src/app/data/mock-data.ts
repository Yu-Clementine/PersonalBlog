export const IMAGES = {
  workspace: "https://images.unsplash.com/photo-1618424181393-ec473a8a0a5c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwd29ya3NwYWNlJTIwbGFwdG9wJTIwZGV2ZWxvcGVyfGVufDF8fHx8MTc3NDE4OTcwNXww&ixlib=rb-4.1.0&q=80&w=1080",
  dashboard: "https://images.unsplash.com/photo-1665470909939-959569b20021?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3ZWIlMjBhcHBsaWNhdGlvbiUyMGRhc2hib2FyZCUyMFVJfGVufDF8fHx8MTc3NDE4OTcwNnww&ixlib=rb-4.1.0&q=80&w=1080",
  coffee: "https://images.unsplash.com/photo-1577958462333-9cfdc588e4eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBzaG9wJTIwcmVhZGluZyUyMHBlYWNlZnVsfGVufDF8fHx8MTc3NDE4OTcwNnww&ixlib=rb-4.1.0&q=80&w=1080",
  hiking: "https://images.unsplash.com/photo-1702583503318-4a1b7c823588?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaWtpbmclMjBtb3VudGFpbiUyMHN1bnNldCUyMG91dGRvb3J8ZW58MXx8fHwxNzc0MTg5NzA3fDA&ixlib=rb-4.1.0&q=80&w=1080",
  collab: "https://images.unsplash.com/photo-1759884247160-27b8465544b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwY29sbGFib3JhdGlvbiUyMHdoaXRlYm9hcmR8ZW58MXx8fHwxNzc0MTg5NzA3fDA&ixlib=rb-4.1.0&q=80&w=1080",
  mobile: "https://images.unsplash.com/photo-1748801583967-3038967d7279?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBkZXNpZ24lMjBwcm90b3R5cGUlMjBtb2NrdXB8ZW58MXx8fHwxNzc0MTg5NzA4fDA&ixlib=rb-4.1.0&q=80&w=1080",
  server: "https://images.unsplash.com/photo-1744868562210-fffb7fa882d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZXJ2ZXIlMjByb29tJTIwY2xvdWQlMjBpbmZyYXN0cnVjdHVyZXxlbnwxfHx8fDE3NzQxODk3MDh8MA&ixlib=rb-4.1.0&q=80&w=1080",
  camera: "https://images.unsplash.com/photo-1763922739195-166396169e4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG90b2dyYXBoeSUyMGNhbWVyYSUyMGNyZWF0aXZlJTIwaG9iYnl8ZW58MXx8fHwxNzc0MTg5NzA5fDA&ixlib=rb-4.1.0&q=80&w=1080",
  coding: "https://images.unsplash.com/photo-1566915896913-549d796d2166?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXZlbG9wZXIlMjBjb2RpbmclMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzc0MTg2OTkyfDA&ixlib=rb-4.1.0&q=80&w=1080",
  ai: "https://images.unsplash.com/photo-1737505599159-5ffc1dcbc08f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpZmljaWFsJTIwaW50ZWxsaWdlbmNlJTIwbmV1cmFsJTIwbmV0d29ya3xlbnwxfHx8fDE3NzQxNTYzNDV8MA&ixlib=rb-4.1.0&q=80&w=1080",
  code: "https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9ncmFtbWluZyUyMGNvZGUlMjBzY3JlZW58ZW58MXx8fHwxNzc0MTU1MTcwfDA&ixlib=rb-4.1.0&q=80&w=1080",
};

/* ── Articles (知识文章) ── */
export interface Article {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: string;
  tags: string[];
  coverImage: string;
  createdAt: string;
  readTime: number;
  likes: number;
}

export const CATEGORIES = ["全部", "前端开发", "后端开发", "AI/ML", "DevOps", "架构设计", "学习笔记"];

export const ALL_TAGS = [
  "React", "Vue", "TypeScript", "JavaScript", "Node.js", "Python",
  "Docker", "Kubernetes", "AWS", "机器学习", "深度学习",
  "PostgreSQL", "MongoDB", "Redis", "GraphQL", "REST API",
  "性能优化", "架构设计", "微服务", "算法", "Next.js", "Rust", "Go",
];

export const articleList = [
  {
    id: "1",
    title: "费曼高阶学习方法",
    category: "学习笔记",
    tags: ["#学习", "#费曼学习法", "#高效学习"],
    date: "2024-03-20",
    contentUrl:
      "https://raw.githubusercontent.com/Yu-Clementine/my-blog-posts/refs/heads/main/费曼高阶学习方法.md",
    coverImage: "https://via.placeholder.com/800x450?text=Feynman+Learning",
    readTime: 15,
    summary: "用费曼学习法进行知识拆解与复述，更高效掌握复杂概念。",
  },
  {
    id: "2",
    title: "深入理解 React Server Components：从原理到实践",
    category: "前端开发",
    tags: ["#React", "#性能优化", "#架构设计"],
    date: "2026-03-20",
    contentUrl:
      "https://raw.githubusercontent.com/Yu-Clementine/my-blog-posts/refs/heads/main/react-server-components.md",
    coverImage: "https://images.unsplash.com/photo-1566915896913-549d796d2166",
    readTime: 12,
    summary: "从原理到实战，系统拆解 React Server Components 的优势与使用场景。",
  },
  {
    id: "3",
    title: "Kubernetes 多集群管理实战指南",
    category: "DevOps",
    tags: ["#Kubernetes", "#微服务", "#AWS"],
    date: "2026-03-12",
    contentUrl:
      "https://raw.githubusercontent.com/Yu-Clementine/my-blog-posts/refs/heads/main/kubernetes-multicluster.md",
    coverImage: "https://images.unsplash.com/photo-1744868562210-fffb7fa882d9",
    readTime: 18,
    summary: "涵盖多集群管理、容灾、跨区域部署与一致性方案的落地指南。",
  },
];

export const ARTICLES: Article[] = [
  {
    id: "1",
    title: "深入理解 React Server Components：从原理到实践",
    summary: "React Server Components 是 React 生态中最重要的架构革新之一。本文从底层原理出发，详细分析 RSC 的工作机制和性能优势。",
    content: `# 深入理解 React Server Components

## 什么是 Server Components？

React Server Components 允许你编写只在服务器端运行的组件。这些组件可以直接访问数据库、文件系统等服务器资源，而不会增加客户端 JavaScript 的体积。

\`\`\`tsx
// Server Component 示例
async function ArticleList() {
  const articles = await db.query('SELECT * FROM articles');
  return (
    <ul>
      {articles.map(a => <li key={a.id}>{a.title}</li>)}
    </ul>
  );
}
\`\`\`

## 核心优势

1. **零客户端 JavaScript** — Server Components 的代码不会被发送到浏览器
2. **直接数据访问** — 无需 API 层，直接在组件中查询数据
3. **自动代码分割** — Client Components 自动按需加载

## 与 Client Components 的协作

Server Components 和 Client Components 可以自由组合。关键原则是：
- 默认使用 Server Components
- 仅在需要交互或浏览器 API 时添加 \`"use client"\`
- 通过 Props 向 Client Components 传递序列化数据

## 实践中的架构模式

\`\`\`
app/
├── layout.tsx        ← Server Component
├── page.tsx          ← Server Component
├── components/
│   ├── Header.tsx    ← Client Component (交互)
│   ├── ArticleList.tsx ← Server Component
│   └── LikeButton.tsx  ← Client Component (交互)
\`\`\`

合理使用 Suspense 边界可以实现渐进式加载，提升用户体验。`,
    category: "前端开发",
    tags: ["React", "TypeScript", "性能优化", "架构设计"],
    coverImage: IMAGES.coding,
    createdAt: "2026-03-20",
    readTime: 12,
    likes: 342,
  },
  {
    id: "2",
    title: "用 Rust 重写 Node.js 工具链：为什么以及如何做",
    summary: "探讨前端工具链从 JavaScript 向 Rust 迁移的趋势，分析 SWC、Turbopack、Biome 等工具的设计哲学。",
    content: `# Rust 重写前端工具链

## 为什么是 Rust？

Rust 提供了接近 C/C++ 的性能，同时保证了内存安全。这使它成为替代 JavaScript 编写工具链的理想选择。

## 主要项目

- **SWC** — 替代 Babel，编译速度提升 20-70 倍
- **Turbopack** — 替代 Webpack，增量构建提升 700 倍
- **Biome** — 替代 ESLint + Prettier，统一的代码质量工具
- **Oxc** — 高性能 JavaScript 编译器和 linter

## 如何在项目中采用

\`\`\`json
{
  "devDependencies": {
    "@biomejs/biome": "^1.5.0",
    "@swc/core": "^1.3.0"
  }
}
\`\`\`

渐进式迁移是最稳妥的方案，从构建工具开始，逐步替换 lint 和格式化工具。`,
    category: "前端开发",
    tags: ["Rust", "Node.js", "性能优化"],
    coverImage: IMAGES.code,
    createdAt: "2026-03-18",
    readTime: 15,
    likes: 278,
  },
  {
    id: "3",
    title: "构建生产级 RAG 系统：从理论到部署",
    summary: "RAG 是当前 AI 应用最热门的架构模式。本文涵盖向量数据库选型、Embedding 策略和完整的部署方案。",
    content: `# 构建生产级 RAG 系统

## 架构概览

RAG（Retrieval-Augmented Generation）系统由三个核心模块组成：

1. **文档处理管线** — 切分、清洗、Embedding
2. **向量检索引擎** — 相似度搜索、重排序
3. **生成模块** — Prompt 构造、LLM 推理

## 技术选型

| 组件 | 推荐方案 |
|------|---------|
| 向量数据库 | Pinecone / pgvector |
| Embedding | OpenAI text-embedding-3 |
| LLM | GPT-4o / Claude 3.5 |
| 编排框架 | LangChain / LlamaIndex |

## 关键优化点

- Chunk 大小对检索质量影响巨大，推荐 512 tokens
- Hybrid Search（向量 + 关键词）比纯向量检索效果更好
- 使用 Reranker 模型做二次排序`,
    category: "AI/ML",
    tags: ["机器学习", "Python", "架构设计"],
    coverImage: IMAGES.ai,
    createdAt: "2026-03-15",
    readTime: 20,
    likes: 512,
  },
  {
    id: "4",
    title: "Kubernetes 多集群管理实战指南",
    summary: "当微服务规模增长到一定程度，单集群 K8s 已无法满足需求。本文分享多集群管理的最佳实践。",
    content: `# Kubernetes 多集群管理

## 为什么需要多集群？

- **高可用** — 跨区域容灾
- **合规** — 数据本地化要求
- **隔离** — 环境 / 租户隔离
- **性能** — 就近部署降低延迟

## 管理方案对比

| 方案 | 复杂度 | 适用场景 |
|------|--------|---------|
| Cluster API | 高 | 大规模标准化集群 |
| Rancher | 中 | 多云统一管理 |
| ArgoCD | 低 | GitOps 持续部署 |

## 服务网格

Istio 多集群模式可以实现跨集群的服务发现和流量管理，是生产环境的推荐方案。`,
    category: "DevOps",
    tags: ["Kubernetes", "Docker", "微服务", "AWS"],
    coverImage: IMAGES.server,
    createdAt: "2026-03-12",
    readTime: 18,
    likes: 189,
  },
  {
    id: "5",
    title: "PostgreSQL 高级查询优化：从 EXPLAIN 到索引策略",
    summary: "深入分析 PostgreSQL 查询计划器的工作原理，通过真实案例展示如何识别和优化慢查询。",
    content: `# PostgreSQL 查询优化

## EXPLAIN ANALYZE 深度解读

\`\`\`sql
EXPLAIN (ANALYZE, BUFFERS, FORMAT TEXT)
SELECT u.name, count(o.id)
FROM users u
JOIN orders o ON o.user_id = u.id
WHERE o.created_at > '2026-01-01'
GROUP BY u.name
ORDER BY count(o.id) DESC
LIMIT 10;
\`\`\`

关注三个关键指标：
- **actual time** — 实际执行时间
- **rows** — 实际返回行数 vs 估算行数
- **buffers** — 缓存命中率

## 索引策略

1. B-tree 索引适合等值查询和范围查询
2. GIN 索引适合全文搜索和 JSONB
3. 部分索引可以大幅减少索引体积`,
    category: "后端开发",
    tags: ["PostgreSQL", "性能优化"],
    coverImage: IMAGES.workspace,
    createdAt: "2026-03-10",
    readTime: 14,
    likes: 156,
  },
  {
    id: "6",
    title: "TypeScript 5.x 类型体操进阶：实现类型安全路由",
    summary: "利用 TypeScript 高级类型系统实现编译时路由类型检查，从 Template Literal Types 到 Conditional Types。",
    content: `# TypeScript 类型体操进阶

## Template Literal Types

\`\`\`typescript
type Route = '/users/:id' | '/posts/:slug';

type ExtractParams<T extends string> =
  T extends \`\${string}:\${infer Param}/\${infer Rest}\`
    ? Param | ExtractParams<Rest>
    : T extends \`\${string}:\${infer Param}\`
      ? Param
      : never;

type UserParams = ExtractParams<'/users/:id'>;
// => 'id'
\`\`\`

## 实际应用

通过这种类型推导，我们可以让路由函数在编译时检查参数是否正确：

\`\`\`typescript
function navigate<T extends Route>(
  path: T,
  params: Record<ExtractParams<T>, string>
) { /* ... */ }

navigate('/users/:id', { id: '123' }); // ✅
navigate('/users/:id', { slug: '123' }); // ❌ 类型错误
\`\`\``,
    category: "前端开发",
    tags: ["TypeScript", "React", "架构设计"],
    coverImage: IMAGES.code,
    createdAt: "2026-03-08",
    readTime: 16,
    likes: 234,
  },
  {
    id: "7",
    title: "动态规划从入门到精通：我的算法学习笔记",
    summary: "系统整理动态规划的核心思想、常见模型和解题模板，配合经典题目详细讲解。",
    content: `# 动态规划学习笔记

## 核心思想

动态规划的本质是**用空间换时间**，通过记忆化避免重复计算。

## 五步解题法

1. **定义状态** — dp[i] 表示什么
2. **状态转移方程** — dp[i] 和 dp[i-1] 的关系
3. **初始条件** — dp[0] 等于什么
4. **计算顺序** — 从小到大还是从大到小
5. **返回值** — dp[n] 还是 max(dp[...])

## 经典模型

\`\`\`python
# 最长递增子序列 LIS
def lengthOfLIS(nums):
    dp = [1] * len(nums)
    for i in range(1, len(nums)):
        for j in range(i):
            if nums[j] < nums[i]:
                dp[i] = max(dp[i], dp[j] + 1)
    return max(dp)
\`\`\`

掌握了这些模型，大部分 DP 题目都能迎刃而解。`,
    category: "学习笔记",
    tags: ["算法", "JavaScript", "Python"],
    coverImage: IMAGES.coffee,
    createdAt: "2026-03-05",
    readTime: 25,
    likes: 445,
  },
  {
    id: "8",
    title: "从零搭建全栈 SaaS：技术选型与架构设计",
    summary: "分享一个完整 SaaS 项目的技术栈选型过程，包括前端框架、后端服务、数据库、CI/CD 等方面的考量。",
    content: `# 全栈 SaaS 项目搭建

## 技术选型

| 层级 | 技术方案 |
|------|---------|
| 前端 | Next.js 14 + TypeScript |
| 后端 | Node.js + Fastify |
| 数据库 | PostgreSQL + Redis |
| 部署 | Vercel + AWS ECS |
| CI/CD | GitHub Actions |

## 架构要点

- **多租户隔离** — Schema 级别隔离
- **认证授权** — JWT + RBAC
- **支付集成** — Stripe Billing
- **可观测性** — OpenTelemetry + Grafana

## 关键决策

选择 Fastify 而非 Express 是因为它的性能更好，且原生支持 TypeScript 的 Schema 验证。`,
    category: "架构设计",
    tags: ["React", "Node.js", "PostgreSQL", "架构设计", "AWS"],
    coverImage: IMAGES.dashboard,
    createdAt: "2026-03-01",
    readTime: 22,
    likes: 367,
  },
];

/* ── Works (作品/项目) ── */
export interface Project {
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

export const PROJECTS: Project[] = [
  {
    id: "p1",
    title: "CloudBoard — 实时协作白板",
    description: "支持多人实时协作的在线白板应用，采用 CRDT 实现无冲突数据同步",
    longDescription: "一款面向远程团队的实时协作白板工具。使用 CRDT（无冲突复制数据类型）解决多人同时编辑的数据一致性问题，支持无限画布、便签、图形绘制、思维导图等功能。WebSocket 长连接保证了毫秒级的同步延迟。",
    techStack: ["React", "TypeScript", "Node.js", "WebSocket", "Redis", "PostgreSQL"],
    coverImage: IMAGES.collab,
    role: "全栈开发 & 架构设计",
    year: "2026",
    link: "https://cloudboard.app",
    github: "https://github.com",
    highlights: ["日活 2,000+ 用户", "P99 延迟 < 50ms", "CRDT 无冲突同步", "支持离线编辑"],
    contentUrl: "https://raw.githubusercontent.com/Yu-Clementine/my-blog-posts/refs/heads/main/projects/cloudboard.md",
  },
  {
    id: "p2",
    title: "SnapUI — 移动端组件库",
    description: "高性能 React Native 组件库，提供 60+ 精心设计的 UI 组件",
    longDescription: "为 React Native 生态设计的企业级组件库。每个组件都经过性能优化和无障碍测试，支持主题定制、RTL 布局和暗色模式。完善的文档和 Storybook 交互示例降低了团队的接入成本。",
    techStack: ["React Native", "TypeScript", "Storybook", "Jest"],
    coverImage: IMAGES.mobile,
    role: "核心开发者",
    year: "2025",
    github: "https://github.com",
    highlights: ["60+ 组件", "npm 周下载 5,000+", "100% TypeScript", "完善的文档体系"],
    contentUrl: "https://raw.githubusercontent.com/Yu-Clementine/my-blog-posts/refs/heads/main/projects/snapui.md",
  },
  {
    id: "p3",
    title: "DeployPilot — 智能部署平台",
    description: "基于 Kubernetes 的自动化部署平台，内置灰度发布和回滚机制",
    longDescription: "一套完整的 CI/CD 和部署管理平台。通过 GitOps 工作流实现代码提交到生产部署的全自动化，内置金丝雀发布、蓝绿部署等策略，配合实时监控和一键回滚机制保障发布安全。",
    techStack: ["Go", "Kubernetes", "Docker", "Prometheus", "Grafana", "PostgreSQL"],
    coverImage: IMAGES.server,
    role: "后端开发",
    year: "2025",
    highlights: ["管理 50+ 微服务", "发布成功率 99.8%", "平均部署时间 < 3 分钟", "零停机发布"],
    contentUrl: "https://raw.githubusercontent.com/Yu-Clementine/my-blog-posts/refs/heads/main/projects/deploy-pilot.md",
  },
  {
    id: "p4",
    title: "LensFlow — 摄影作品集管理",
    description: "面向摄影师的作品集管理和展示平台，支持智能分类和水印",
    longDescription: "为摄影爱好者和专业摄影师设计的作品管理平台。集成了 AI 图像分类、EXIF 信息解析、批量水印处理等功能。采用 CDN 加速和渐进式图片加载，确保高分辨率图片的快速展示。",
    techStack: ["Next.js", "Python", "FastAPI", "AWS S3", "CloudFront", "TensorFlow"],
    coverImage: IMAGES.camera,
    role: "独立开发",
    year: "2025",
    link: "https://lensflow.app",
    highlights: ["AI 智能分类", "全球 CDN 加速", "批量水印处理", "EXIF 信息展示"],
    contentUrl: "https://raw.githubusercontent.com/Yu-Clementine/my-blog-posts/refs/heads/main/projects/lensflow.md",
  },
];

/* ── Skills ── */
export interface Skill {
  name: string;
  level: number; // 0-100
  category: "frontend" | "backend" | "devops" | "other";
}

export const SKILLS: Skill[] = [
  { name: "React / Next.js", level: 95, category: "frontend" },
  { name: "TypeScript", level: 92, category: "frontend" },
  { name: "Vue 3", level: 78, category: "frontend" },
  { name: "CSS / Tailwind", level: 88, category: "frontend" },
  { name: "Node.js / Express", level: 90, category: "backend" },
  { name: "Python / FastAPI", level: 75, category: "backend" },
  { name: "PostgreSQL", level: 85, category: "backend" },
  { name: "Redis / MongoDB", level: 72, category: "backend" },
  { name: "Docker / K8s", level: 70, category: "devops" },
  { name: "AWS / GCP", level: 68, category: "devops" },
  { name: "CI/CD", level: 80, category: "devops" },
  { name: "Git / GitHub", level: 92, category: "other" },
];

/* ── Timeline ── */
export interface TimelineItem {
  year: string;
  title: string;
  description: string;
  type: "work" | "education" | "milestone" | "project";
}

export const TIMELINE: TimelineItem[] = [
  { year: "2026", title: "xxxxxxx", description: "xxxxxxxxxx", type: "work" },
  { year: "2024.07-2024.09", title: "xxxxxxxxxx", description: "xxxxxxx", type: "project" },
  { year: "2023", title: "xxxxxxx", description: "xxxxxxxx", type: "work" },
  { year: "2024", title: "xxxxxxxxxxxxxx", description: "xxxxxxxxxxx", type: "education" },
  { year: "2022", title: "xxxxxxxxx", description: "xxxxxxxxxxx", type: "milestone" },
];

/* ── Life Stories (生活中的我 详情) ── */
export interface LifeStory {
  id: string;
  title: string;
  subtitle: string;
  coverImage: string;
  gallery: string[];
  icon: string;
  color: string;
  videoUrl: string;
  content: string;
  date: string;
}

export const LIFE_STORIES: LifeStory[] = [
  {
    id: "hiking",
    title: "户外徒步",
    subtitle: "用脚步丈量世界",
    coverImage: "https://images.unsplash.com/photo-1702583503318-4a1b7c823588?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaWtpbmclMjBtb3VudGFpbiUyMHN1bnNldCUyMG91dGRvb3J8ZW58MXx8fHwxNzc0MTg5NzA3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    gallery: [
      "https://images.unsplash.com/photo-1769970359056-1211a89a42fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbHBpbmUlMjBsYWtlJTIwbW91bnRhaW4lMjByZWZsZWN0aW9uJTIwbmF0dXJlfGVufDF8fHx8MTc3NDE5NDAyN3ww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1742379236765-f7a5dbef04b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2FzdGFsJTIwc3Vuc2V0JTIwb2NlYW4lMjBjbGlmZiUyMGJlYXV0aWZ1bHxlbnwxfHx8fDE3NzQxOTQwMjV8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1702583503318-4a1b7c823588?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaWtpbmclMjBtb3VudGFpbiUyMHN1bnNldCUyMG91dGRvb3J8ZW58MXx8fHwxNzc0MTg5NzA3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    icon: "🏔️",
    color: "tiffany",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    content: `# 用脚步丈量世界

每次登上山顶，俯瞰脚下的云海和远方的山峦，都会觉得在代码之外，世界还有无限辽阔的空间。

## 为什么喜欢徒步？

对于一个每天面对屏幕的程序员来说，徒步是最好的「重启」方式。没有 Wi-Fi，没有通知推送，只有脚下的路和眼前的风景。

> 走了很多路之后你会发现，最美的风景往往出现在你想放弃的下一个转角。

## 印象最深的几次

- **武功山** — 凌晨出发，在高山草甸上看了人生第一次日出
- **雨崩徒步** — 四天三夜的高原徒步，冰湖的倒影至今难忘
- **富士山** — 从五合目出发的夜间登山，在山顶等到了「御来光」

## 和编程的关系

说来有趣，徒步教会了我很多编程中用到的品质——耐心、坚持、合理分配体力（就像合理分配精力做项目一样），以及最重要的：享受过程，而不只是结果。

下一个目标是 EBC（珠峰大本营），已经开始训练了。`,
    date: "2026-02",
  },
  {
    id: "photography",
    title: "摄影",
    subtitle: "光影中的诗意",
    coverImage: "https://images.unsplash.com/photo-1763922739195-166396169e4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG90b2dyYXBoeSUyMGNhbWVyYSUyMGNyZWF0aXZlJTIwaG9iYnl8ZW58MXx8fHwxNzc0MTg5NzA5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    gallery: [
      "https://images.unsplash.com/photo-1745402440689-df47fe738d07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGVycnklMjBibG9zc29tJTIwc3ByaW5nJTIwamFwYW4lMjB0ZW1wbGV8ZW58MXx8fHwxNzc0MTk0MDI0fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1625059349118-6361089599c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXJpcyUyMGV1cm9wZWFuJTIwYXJjaGl0ZWN0dXJlJTIwZWxlZ2FudHxlbnwxfHx8fDE3NzQxOTQwMjZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1742379236765-f7a5dbef04b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2FzdGFsJTIwc3Vuc2V0JTIwb2NlYW4lMjBjbGlmZiUyMGJlYXV0aWZ1bHxlbnwxfHx8fDE3NzQxOTQwMjV8MA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    icon: "📸",
    color: "pink",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    content: `# 光影中的诗意

摄影对我而言，是一种「观察的练习」。它教会我注意身边那些容易被忽略的光线、色彩和瞬间。

## 我的器材

- **主力机** — Sony A7IV + 24-70 f/2.8 GM
- **挂机头** — 50mm f/1.4，拍人像和日常
- **旅行搭档** — Ricoh GR IIIx，小巧随身

## 喜欢拍什么

城市街头、自然风光、旅行途中的陌生人。我觉得好的照片不一定要多么完美的构图，但一定要有「感觉」——那种让你停下来多看一眼的东西。

## 摄影与编程

这两者有一个共同点：都是关于「创造」的。写代码是用逻辑搭建虚拟世界，拍照是用光影记录真实世界。它们从不同角度满足了我对创造的渴望。

> 最好的相机是你随身携带的那一台。`,
    date: "2026-01",
  },
  {
    id: "reading",
    title: "咖啡与阅读",
    subtitle: "在文字间旅行",
    coverImage: "https://images.unsplash.com/photo-1577958462333-9cfdc588e4eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBzaG9wJTIwcmVhZGluZyUyMHBlYWNlZnVsfGVufDF8fHx8MTc3NDE4OTcwNnww&ixlib=rb-4.1.0&q=80&w=1080",
    gallery: [
      "https://images.unsplash.com/photo-1767667693016-d4d71539617e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3p5JTIwYm9va3NoZWxmJTIwcmVhZGluZyUyMG5vb2slMjB3YXJtfGVufDF8fHx8MTc3NDE5NDAyNXww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1577958462333-9cfdc588e4eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBzaG9wJTIwcmVhZGluZyUyMHBlYWNlZnVsfGVufDF8fHx8MTc3NDE4OTcwNnww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1743565900437-f232da3a22c5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9ncmFtbWluZyUyMGJvb2tzJTIwbGlicmFyeSUyMHN0dWR5fGVufDF8fHx8MTc3NDE5MzEyMXww&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    icon: "☕",
    color: "gold",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    content: `# 在文字间旅行

周末最惬意的时光，就是找一间安静的咖啡馆，点一杯手冲，打开一本书，让时间慢下来。

## 最近在读

- 📖 **《Refactoring》** — Martin Fowler 的经典重构指南，常读常新
- 📖 **《小王子》** — 每年重读一次，每次都有新感悟
- 📖 **《人月神话》** — 软件工程的永恒话题

## 关于咖啡

从速溶到手冲，从拿铁到 SOE，慢慢入了咖啡这个坑。现在用的是 Comandante C40 手摇磨豆机 + V60 滤杯，每天早上手冲一杯是雷打不动的仪式感。

## 阅读对工作的影响

技术书籍帮我建立系统性的知识框架，非技术书籍则帮我保持对世界的好奇心和同理心。好的产品经理和好的工程师，往往都是阅读量很大的人。

> 一个人的精神发育史就是他的阅读史。`,
    date: "2026-03",
  },
  {
    id: "coding-life",
    title: "编码日常",
    subtitle: "深夜与代码",
    coverImage: "https://images.unsplash.com/photo-1692106979244-a2ac98253f6b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuaWdodCUyMGNvZGluZyUyMHByb2dyYW1tZXIlMjBkYXJrJTIwc2NyZWVufGVufDF8fHx8MTc3NDE5NDAyNnww&ixlib=rb-4.1.0&q=80&w=1080",
    gallery: [
      "https://images.unsplash.com/photo-1618424181393-ec473a8a0a5c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwd29ya3NwYWNlJTIwbGFwdG9wJTIwZGV2ZWxvcGVyfGVufDF8fHx8MTc3NDE4OTcwNXww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1692106979244-a2ac98253f6b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuaWdodCUyMGNvZGluZyUyMHByb2dyYW1tZXIlMjBkYXJrJTIwc2NyZWVufGVufDF8fHx8MTc3NDE5NDAyNnww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1566915896913-549d796d2166?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXZlbG9wZXIlMjBjb2RpbmclMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzc0MTg2OTkyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    icon: "💻",
    color: "lavender",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    content: `# 深夜与代码

有些人在清晨最有灵感，而我在深夜。当城市安静下来，只剩屏幕的光和键盘的声音，是我效率最高的时候。

## 我的桌面

- **显示器** — Dell U2723QE 4K，代码字体纤毫毕现
- **键盘** — HHKB Professional Hybrid Type-S，写代码的快乐加倍
- **鼠标** — Logitech MX Master 3S
- **耳机** — Sony WH-1000XM5，隔绝世界

## 编程之美

很多人觉得编程就是写 if-else，但我觉得写出优雅的代码和写出一篇好文章没有本质区别。它们都需要清晰的逻辑、恰到好处的抽象、以及对「简洁」的执着追求。

## 我的开发流

\`\`\`
想法 → 草图 → 最小可行版本 → 收集反馈 → 迭代优化
\`\`\`

最享受的时刻是当你终于解决了一个困扰你好几天的 bug，那种豁然开朗的感觉，是任何其他事情都无法替代的。

> 代码是写给人看的，顺便让机器执行。`,
    date: "2026-03",
  },
];

/* ── Music (音乐播放器) ── */
export interface MusicTrack {
  id: string;
  title: string;
  artist: string;
  duration: number; // 秒
  coverImage: string;
  audioUrl: string;
  genre: string;
}

export const MUSIC_TRACKS: MusicTrack[] = [
  {
    id: "1",
    title: "Moonlight Sonata",
    artist: "Ludwig van Beethoven",
    duration: 360, // 6:00
    coverImage: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaWFubyUyMG11c2ljJTIwc2hlZXR8ZW58MXx8fHwxNzc0MTk0MDI3fDA&ixlib=rb-4.1.0&q=80&w=400",
    audioUrl: "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav", // 占位符，需要实际音频文件
    genre: "Classical",
  },
  {
    id: "2",
    title: "River Flows in You",
    artist: "Yiruma",
    duration: 240, // 4:00
    coverImage: "https://images.unsplash.com/photo-1458560871784-56d23406c091?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaWFubyUyMG11c2ljJTIwcm9tYW50aWN8ZW58MXx8fHwxNzc0MTk0MDI3fDA&ixlib=rb-4.1.0&q=80&w=400",
    audioUrl: "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav", // 占位符
    genre: "New Age",
  },
  {
    id: "3",
    title: "Nocturne Op. 9 No. 2",
    artist: "Frédéric Chopin",
    duration: 285, // 4:45
    coverImage: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGFzc2ljYWwlMjBtdXNpYyUyMHNjb3JlJTIwcGlhbm98ZW58MXx8fHwxNzc0MTk0MDI4fDA&ixlib=rb-4.1.0&q=80&w=400",
    audioUrl: "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav", // 占位符
    genre: "Classical",
  },
];