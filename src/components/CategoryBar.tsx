import { Category, CATEGORIES } from "../types";
import { cn } from "../lib/utils";

interface CategoryBarProps {
  activeCategory: Category;
  onCategoryChange: (category: Category) => void;
}

export function CategoryBar({ activeCategory, onCategoryChange }: CategoryBarProps) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-4 no-scrollbar">
      {CATEGORIES.map((category) => (
        <button
          key={category}
          onClick={() => onCategoryChange(category)}
          className={cn(
            "px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200",
            activeCategory === category
              ? "bg-gray-900 text-white shadow-lg shadow-gray-200"
              : "bg-white text-gray-600 border border-gray-100 hover:border-gray-300 hover:bg-gray-50"
          )}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
