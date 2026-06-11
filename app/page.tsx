"use client";

import { useState, useMemo } from "react";
import { newsItems, categories } from "@/lib/data";

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(6);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filteredItems = useMemo(() => {
    let items = newsItems;
    if (activeCategory !== "all") {
      items = items.filter((item) => item.category === activeCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      items = items.filter(
        (item) =>
          item.headline.toLowerCase().includes(q) ||
          item.body.toLowerCase().includes(q)
      );
    }
    return items;
  }, [activeCategory, searchQuery]);

  const displayedItems = filteredItems.slice(0, visibleCount);

  const handleToggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 md:p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
          Climate & Sustainability Tracker
        </h1>
        <p className="mt-1 text-gray-600 dark:text-gray-400 text-sm md:text-base">
          Real-time carbon metrics, policy updates, and environmental news — aggregated from verified sources.
        </p>
      </div>

      {/* Category filters + search */}
      <div className="mb-6 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                activeCategory === cat.key
                  ? "bg-green-600 text-white"
                  : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
        <input
          type="text"
          placeholder="Search headlines..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full sm:w-64 px-3 py-1.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-sm text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>

      {/* Card grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {displayedItems.length === 0 && (
          <div className="col-span-full text-center py-12 text-gray-500 dark:text-gray-400">
            No items match your filters. Try a different category or search term.
          </div>
        )}
        {displayedItems.map((item) => (
          <div
            key={item.id}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 overflow-hidden transition-all duration-200 hover:shadow-lg flex flex-col"
          >
            {/* Colored image placeholder */}
            <div
              className="h-24 md:h-28 w-full flex items-center justify-center text-white text-xs font-bold uppercase tracking-wider"
              style={{ backgroundColor: item.imageColor || "#6b7280" }}
            >
              <span>{item.category}</span>
            </div>

            {/* Card content */}
            <div className="p-3 flex flex-col flex-1">
              <h3
                className="text-sm font-semibold text-gray-900 dark:text-white leading-snug mb-1 cursor-pointer hover:text-green-600 dark:hover:text-green-400"
                onClick={() => handleToggleExpand(item.id)}
              >
                {item.headline}
              </h3>

              {/* Expandable body */}
              <div
                className={`text-xs text-gray-600 dark:text-gray-400 leading-relaxed mb-2 transition-all ${
                  expandedId === item.id ? "" : "line-clamp-2"
                }`}
              >
                {item.body}
              </div>

              {/* Stat or status badge */}
              <div className="mt-auto flex items-center justify-between flex-wrap gap-1">
                {item.stat && (
                  <span className="inline-block bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 text-[10px] font-medium px-2 py-0.5 rounded-full">
                    {item.stat}
                  </span>
                )}
                {item.status && (
                  <span className="inline-block bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-[10px] font-medium px-2 py-0.5 rounded-full capitalize">
                    {item.status}
                  </span>
                )}
              </div>

              {/* Date and source */}
              <div className="mt-2 text-[10px] text-gray-400 dark:text-gray-500 flex justify-between items-center">
                <span>{item.date}</span>
                <a
                  href={item.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-green-600 dark:hover:text-green-400 underline underline-offset-2"
                >
                  {item.source}
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Load more button */}
      {visibleCount < filteredItems.length && (
        <div className="mt-8 text-center">
          <button
            onClick={() => setVisibleCount((prev) => prev + 6)}
            className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded-lg transition-colors"
          >
            Load More ({filteredItems.length - visibleCount} remaining)
          </button>
        </div>
      )}

      {/* Results count */}
      <div className="mt-4 text-center text-xs text-gray-400 dark:text-gray-500">
        Showing {displayedItems.length} of {filteredItems.length} items
      </div>
    </main>
  );
}
