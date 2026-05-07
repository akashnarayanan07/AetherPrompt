import { ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

export default function AINexus({ highlighted = false }) {
  const providers = [
    {
      name: "ChatGPT",
      url: "https://chatgpt.com",
      color: "#7C3AED",
    },
    {
      name: "Gemini",
      url: "https://gemini.google.com",
      color: "#8B5CF6",
    },
    {
      name: "Blackbox",
      url: "https://blackboxai.com",
      color: "#374151",
    },
    {
      name: "Grok",
      url: "https://grok.com",
      color: "#06b6d4",
    },
    {
      name: "Qwen",
      url: "https://qwenchat.alibaba.com",
      color: "#6366f1",
    },
    {
      name: "DeepSeek",
      url: "https://deepseek.com",
      color: "#ec4899",
    },
  ];

  return (
    <motion.aside
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      style={{
        border: `1px solid ${
          highlighted ? "rgba(124,58,237,0.5)" : "rgba(124,58,237,0.2)"
        }`,
        boxShadow: highlighted
          ? "0 20px 60px rgba(124,58,237,0.12)"
          : "0 8px 32px rgba(31, 38, 135, 0.1)",
      }}
      className="rounded-2xl backdrop-blur-xl bg-gradient-to-br from-indigo-900/20 to-violet-900/10 p-6 h-fit sticky top-32"
    >
      <h3 className="text-lg font-semibold mb-6 text-indigo-100">
        AI Nexus
      </h3>
      <div className="space-y-3">
        {providers.map((provider) => (
          <motion.a
            key={provider.name}
            href={provider.url}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{
              translateY: -4,
              boxShadow: `0 12px 40px ${provider.color}20`,
            }}
            className="flex items-center justify-between p-3 rounded-lg transition-all duration-300 hover:bg-white/5"
            style={{
              borderLeft: `3px solid ${provider.color}`,
            }}
          >
            <span className="text-sm font-medium text-indigo-100">
              {provider.name}
            </span>
            <ExternalLink
              size={16}
              className="text-indigo-300 group-hover:text-indigo-100"
            />
          </motion.a>
        ))}
      </div>
    </motion.aside>
  );
}
