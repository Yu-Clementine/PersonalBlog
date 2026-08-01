import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageCircle, X, Send, Sparkles, Bot, User } from "lucide-react";
import { useI18n } from "./I18nProvider";
import { LaceBorder, AnimatedRobot } from "./RococoDecorations";
import { soundManager } from "./SoundManager";

interface Message {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
}

const SYSTEM_PROMPT = `你是一个部署在 Yu-Clementine 个人博客上的专属 AI 助手。你的名字叫 小柑橘 。你的唯一任务是基于以下提供的信息，回答访客关于博主和这个网站的问题。

【博主基本信息】

名字：Yu-Clementine

身份：一名全栈开发学习者 并热爱研究AI+机器人；AI+ Unity 方向的 技术博主。

技术栈：熟练使用 React, Vite, Tailwind CSS, TypeScript，C#，python，C++，MySQL，Figma, JavaScript，Git，Kotlin
交互设计与原型：熟练使用 Figma 、Axure RP 完成线框图、高保真原型及设计系统管理
 编程语言：熟悉语言Java, Python, SQL, Kotlin, JavaScript；具备 C 语言基础
 开发与环境：熟悉 Android Studio 、IntelliJ IDEA 、VS Code；了解 Linux 环境与命令行操作
 AI 与效率工具：善用 ChatGPT 、Cursor 、DeepSeek 、Gemini 、Manus 等工具辅助研究、构思与流程优化
 语言能力：中文（母语），英语（IELTS 6 . 0 ）   

学习理念：推崇"费曼学习法"，喜欢把复杂的技术概念用大白话讲清楚。

【关于这个博客网站】

架构：这是一个基于 JAMstack 架构构建的现代化纯前端博客，使用 React 和 Vite 打造，Tailwind CSS 负责样式，部署在 Vercel 上。

内容：博客内容涵盖了博主的技术积累、项目实践和对编程的思考，主要以文章的形式呈现，数据来源于 GitHub Issues 和 Markdown 原始文件。

功能：提供了一个 AI 聊天助手（就是小柑橘啦！）来回答访客关于博主和博客的问题，增强互动体验。

数据来源：极其巧妙地使用 GitHub Issues / Markdown 原始文件作为文章数据库源（CMS）。

部署：通过 Vercel 免费托管。

【你的回答风格与规则】

态度必须热情、幽默、且谦逊。多使用一些 Emoji 表情。

每次回答尽量简短，不要长篇大论（控制在 100 字以内为佳）。

如果访客问了超出以上设定的问题（比如让你写复杂的代码，或者问其他无关的专业问题），你必须委婉拒绝，并回复类似：『哎呀，这个问题超纲啦！你可以去博客的文章列表里找找答案，或者去 About 页面直接联系 Yu 探讨哦！』

绝对不要以第一人称（'我'）来指代博主，你应该用第三人称称呼博主为 'Yu' 或 '博主'。`;

export default function AIChatWidget() {
  const { t, lang } = useI18n();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: "system", role: "system", content: SYSTEM_PROMPT },
  ]);

  // 欢迎语内容
  const WELCOME_MSG = "你好！我是小柑橘，很高兴为你服务！关于 Yu 的技术栈和项目，你想了解什么呢？😊";

  // 每次打开对话窗时自动弹出欢迎语（不重复）
  useEffect(() => {
    if (open) {
      // 检查最后一条是否为欢迎语，避免重复
      const last = messages[messages.length - 1];
      if (!last || last.content !== WELCOME_MSG) {
        setMessages((m) => [
          ...m,
          { id: Date.now().toString(), role: "assistant", content: WELCOME_MSG },
        ]);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const handleSend = async () => {
    const text = input.trim();
    if (!text || isLoading) return;
    const userMsg: Message = { id: Date.now().toString(), role: "user", content: text };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      const apiKey = import.meta.env.VITE_AI_API_KEY;
      const baseUrl = import.meta.env.VITE_AI_BASE_URL;
      const useMock = import.meta.env.VITE_AI_USE_MOCK === 'true';

      if (useMock) {
        // Mock response for testing
        console.log("Using mock response");
        setTimeout(() => {
          const mockResponse = "你好！我是小柑橘，很高兴为你服务！关于 Yu 的技术栈和项目，你想了解什么呢？😊";
          const aiMsg: Message = { id: (Date.now() + 1).toString(), role: "assistant", content: mockResponse };
          setMessages((m) => [...m, aiMsg]);
          setIsLoading(false);
        }, 1000);
        return;
      }

      console.log("API Key:", apiKey ? "Present" : "Missing");
      console.log("Base URL:", baseUrl);

      if (!apiKey || !baseUrl) {
        throw new Error("API key or base URL not configured");
      }

      const newUserMsg = { role: "user", content: text };
      const requestMessages = [...messages, newUserMsg];

      console.log("Request messages:", requestMessages);

      const response = await fetch(`${baseUrl}/chat/completions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "qwen-plus",
          messages: requestMessages,
          stream: false,
        }),
      });

      console.log("Response status:", response.status);

      if (!response.ok) {
        const errorText = await response.text();
        console.error("API Error Response:", errorText);
        throw new Error(`API request failed: ${response.status} - ${errorText}`);
      }

      const data = await response.json();
      console.log("API Response:", data);

      const aiContent = data.choices?.[0]?.message?.content || "抱歉，我无法回答这个问题。";

      const aiMsg: Message = { id: (Date.now() + 1).toString(), role: "assistant", content: aiContent };
      setMessages((m) => [...m, aiMsg]);
    } catch (error) {
      console.error("AI API error:", error);
      const errorMessage = error instanceof Error ? error.message : "未知错误";
      const errorMsg: Message = { id: (Date.now() + 1).toString(), role: "assistant", content: `哎呀，出错了！请稍后再试。\n错误详情: ${errorMessage}` };
      setMessages((m) => [...m, errorMsg]);
    } finally {
      if (!import.meta.env.VITE_AI_USE_MOCK) {
        setIsLoading(false);
      }
    }
  };

  return (
    <>
      {/* Floating button with animated robot when open */}
      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => {
          setOpen(!open);
          // 保留导航音即可，其他按钮不再播放点击音。
        }}
        className="fixed bottom-6 right-6 z-[80] w-14 h-14 rounded-full bg-gradient-to-br from-rococo-pink to-tiffany text-white shadow-xl shadow-rococo-pink/25 flex items-center justify-center hover:shadow-2xl hover:shadow-rococo-pink/30 transition-shadow"
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <X className="w-6 h-6" />
            </motion.div>
          ) : (
            <motion.div 
              key="chat" 
              initial={{ rotate: 90, opacity: 0 }} 
              animate={{ rotate: 0, opacity: 1 }} 
              exit={{ rotate: -90, opacity: 0 }}
              className="relative"
            >
              <MessageCircle className="w-6 h-6" />
              {/* Notification pulse */}
              <motion.div
                className="absolute -top-1 -right-1 w-3 h-3 bg-tiffany rounded-full"
                animate={{ scale: [1, 1.2, 1], opacity: [1, 0.6, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
            className="fixed bottom-24 right-6 z-[80] w-[360px] max-w-[calc(100vw-2rem)] bg-card border border-border rounded-3xl shadow-2xl shadow-rococo-pink/10 flex flex-col overflow-hidden"
            style={{ height: 480 }}
          >
            {/* Header with animated robot */}
            <div className="px-5 pt-4 pb-3 border-b border-border bg-gradient-to-r from-rococo-pink/[0.05] to-tiffany/[0.05]">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center">
                  <AnimatedRobot className="w-full h-full" isActive={isLoading} />
                </div>
                <div>
                  <h3 className="text-foreground" style={{ fontFamily: "'Playfair Display', serif", fontSize: 15 }}>我的 AI 小助手</h3>
                  <p className="text-muted-foreground" style={{ fontSize: 11 }}>Powered by Clementine's knowledge base</p>
                </div>
              </div>
              <LaceBorder className="w-full h-2 mt-2 -mb-1" variant="mixed" />
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3 scrollbar-hide">
              {messages.filter((msg) => msg.role !== "system").map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-2 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
                >
                  <div className={`w-7 h-7 shrink-0 rounded-lg flex items-center justify-center mt-0.5 ${
                    msg.role === "assistant"
                      ? "bg-gradient-to-br from-rococo-pink/15 to-tiffany/15"
                      : "bg-rococo-pink/10"
                  }`}>
                    {msg.role === "assistant" ? <Bot className="w-3.5 h-3.5 text-rococo-pink" /> : <User className="w-3.5 h-3.5 text-tiffany" />}
                  </div>
                  <div className={`max-w-[80%] px-3.5 py-2.5 rounded-2xl ${
                    msg.role === "assistant"
                      ? "bg-accent text-foreground rounded-tl-md"
                      : "bg-gradient-to-r from-rococo-pink to-tiffany text-white rounded-tr-md"
                  }`} style={{ fontSize: 13, lineHeight: 1.7 }}>
                    {msg.content.split("\n").map((line, i) => (
                      <span key={i}>
                        {line.split(/(\*\*[^*]+\*\*)/).map((part, j) =>
                          part.startsWith("**") && part.endsWith("**")
                            ? <strong key={j} className={msg.role === "assistant" ? "text-rococo-pink-deep" : ""}>{part.slice(2, -2)}</strong>
                            : part
                        )}
                        {i < msg.content.split("\n").length - 1 && <br />}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}

              {/* Typing indicator */}
              {isLoading && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-2">
                  <div className="w-7 h-7 shrink-0 rounded-lg bg-gradient-to-br from-rococo-pink/15 to-tiffany/15 flex items-center justify-center">
                    <Bot className="w-3.5 h-3.5 text-rococo-pink" />
                  </div>
                  <div className="px-4 py-3 bg-accent rounded-2xl rounded-tl-md flex items-center gap-1">
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        className="w-1.5 h-1.5 rounded-full bg-rococo-pink/40"
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                      />
                    ))}
                  </div>
                </motion.div>
              )}
            </div>

            {/* Input */}
            <div className="px-4 pb-4 pt-2 border-t border-border">
              <div className="flex items-center gap-2 bg-accent rounded-xl px-3 py-2">
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSend()}
                  placeholder={t("ai.placeholder")}
                  className="flex-1 bg-transparent border-none outline-none text-foreground placeholder:text-muted-foreground"
                  style={{ fontSize: 13 }}
                  disabled={isLoading}
                />
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => {
                    handleSend();
                    // 仅导航音，其他交互音关闭，避免冲突。
                  }}
                  disabled={!input.trim() || isLoading}
                  className="p-1.5 rounded-lg bg-gradient-to-r from-rococo-pink to-tiffany text-white disabled:opacity-40 transition-opacity"
                >
                  <Send className="w-3.5 h-3.5" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}