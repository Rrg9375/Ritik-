import { motion } from "motion/react";
import { ExternalLink, Clock, Share2 } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { NewsArticle } from "../types";
import { cn } from "../lib/utils";

interface NewsCardProps {
  article: NewsArticle;
  index: number;
}

export function NewsCard({ article, index }: NewsCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="group relative bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-300 flex flex-col"
    >
      <div className="flex items-center justify-between mb-4">
        <span className="px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-blue-600 bg-blue-50 rounded-full">
          {article.category}
        </span>
        <div className="flex items-center gap-3 text-gray-400">
          <button className="hover:text-blue-600 transition-colors">
            <Share2 size={16} />
          </button>
        </div>
      </div>

      <h3 className="text-xl font-semibold text-gray-900 leading-tight mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">
        {article.title}
      </h3>

      <div className="text-gray-600 text-sm leading-relaxed mb-6 line-clamp-3 prose prose-sm max-w-none">
        <ReactMarkdown>{article.summary}</ReactMarkdown>
      </div>

      <div className="mt-auto pt-4 border-t border-gray-50 flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <span className="text-xs font-medium text-gray-500">{article.source}</span>
          <div className="flex items-center gap-1 text-[10px] text-gray-400">
            <Clock size={10} />
            <span>{article.publishedAt}</span>
          </div>
        </div>
        
        <a
          href={article.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700 bg-blue-50 px-3 py-1.5 rounded-lg transition-colors"
        >
          View
          <ExternalLink size={14} />
        </a>
      </div>
    </motion.div>
  );
}
