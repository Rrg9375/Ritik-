import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, TrendingUp, RefreshCcw, LayoutGrid, List, Bell, User } from "lucide-react";
import { fetchFinanceNews } from "./services/newsService";
import { NewsArticle, Category } from "./types";
import { NewsCard } from "./components/NewsCard";
import { CategoryBar } from "./components/CategoryBar";
import { Logo } from "./components/Logo";
import { cn } from "./lib/utils";

export default function App() {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [isRefreshing, setIsRefreshing] = useState(false);

  const loadNews = useCallback(async (category: Category) => {
    setLoading(true);
    const news = await fetchFinanceNews(category === "All" ? "General Finance" : category);
    setArticles(news);
    setLoading(false);
    setIsRefreshing(false);
  }, []);

  useEffect(() => {
    loadNews(activeCategory);
  }, [activeCategory, loadNews]);

  const handleRefresh = () => {
    setIsRefreshing(true);
    loadNews(activeCategory);
  };

  const filteredArticles = articles.filter(article =>
    article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    article.summary.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-gray-900 font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <Logo size="sm" />
            </div>

            <div className="hidden md:flex flex-1 max-w-md mx-8">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="text"
                  placeholder="Search market news..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-gray-100 border-transparent focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 rounded-xl text-sm transition-all outline-none"
                />
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors relative">
                <Bell size={20} />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 border-2 border-white rounded-full"></span>
              </button>
              <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors">
                <User size={20} />
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <div className="flex items-end justify-between mb-6">
            <div>
              <p className="text-sm font-medium text-blue-600 mb-1">Market Overview</p>
              <h2 className="text-3xl font-bold text-gray-900">Latest in Finance</h2>
            </div>
            <button 
              onClick={handleRefresh}
              disabled={isRefreshing}
              className={cn(
                "flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-all",
                isRefreshing && "opacity-50 cursor-not-allowed"
              )}
            >
              <RefreshCcw size={16} className={cn(isRefreshing && "animate-spin")} />
              Refresh
            </button>
          </div>

          <CategoryBar 
            activeCategory={activeCategory} 
            onCategoryChange={setActiveCategory} 
          />
        </div>

        {/* Content Grid */}
        <div className="relative min-h-[400px]">
          <AnimatePresence mode="wait">
            {loading ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-white border border-gray-100 rounded-2xl p-6 animate-pulse">
                    <div className="h-4 w-20 bg-gray-100 rounded-full mb-4"></div>
                    <div className="h-6 w-full bg-gray-100 rounded-lg mb-3"></div>
                    <div className="h-6 w-2/3 bg-gray-100 rounded-lg mb-6"></div>
                    <div className="space-y-2 mb-6">
                      <div className="h-3 w-full bg-gray-50 rounded"></div>
                      <div className="h-3 w-full bg-gray-50 rounded"></div>
                      <div className="h-3 w-4/5 bg-gray-50 rounded"></div>
                    </div>
                    <div className="pt-4 border-t border-gray-50 flex justify-between">
                      <div className="h-3 w-24 bg-gray-50 rounded"></div>
                      <div className="h-3 w-16 bg-gray-50 rounded"></div>
                    </div>
                  </div>
                ))}
              </motion.div>
            ) : filteredArticles.length > 0 ? (
              <motion.div
                key="content"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {filteredArticles.map((article, index) => (
                  <NewsCard key={article.id} article={article} index={index} />
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-20 text-center"
              >
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                  <Search className="text-gray-400" size={32} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">No articles found</h3>
                <p className="text-gray-500 max-w-xs mx-auto">
                  We couldn't find any news matching your search or category. Try a different filter.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-100 bg-white py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-2">
              <Logo size="sm" />
            </div>
            
            <div className="flex items-center gap-8 text-sm text-gray-500">
              <a href="#" className="hover:text-blue-600 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-blue-600 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-blue-600 transition-colors">Contact</a>
            </div>

            <p className="text-sm text-gray-400">
              © 2026 WhiteMoney. Powered by Gemini AI.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
