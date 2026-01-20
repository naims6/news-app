"use client";

import { newsApi } from "@/lib/news-api";
import { NewsArticle } from "@/types/news";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

const News = () => {
  const [countryNews, setCountryNews] = useState<NewsArticle[]>([]);
  const searchParams = useSearchParams();
  const country = searchParams.get("country");

  useEffect(() => {
    const fetchData = async () => {
      const data = await newsApi.getTopHeadlines();
      setCountryNews(data.articles);
    };
    fetchData();
  }, [country]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold">Country News</h1>
        <span className="text-gray-600">Total News: {countryNews.length}</span>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4 border rounded-lg">
        {/* Category */}
        <div>
          <label className="block text-sm font-medium mb-1">Category</label>
          <select className="w-full border rounded px-3 py-2">
            <option value="">All</option>
            <option value="business">Business</option>
            <option value="technology">Technology</option>
            <option value="sports">Sports</option>
          </select>
        </div>

        {/* Language */}
        <div>
          <label className="block text-sm font-medium mb-1">Language</label>
          <select className="w-full border rounded px-3 py-2">
            <option value="">All</option>
            <option value="en">English</option>
            <option value="hi">Hindi</option>
            <option value="fr">French</option>
          </select>
        </div>

        {/* Source */}
        <div>
          <label className="block text-sm font-medium mb-1">Source</label>
          <input
            type="text"
            placeholder="bbc-news, cnn"
            className="w-full border rounded px-3 py-2"
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <button className="px-4 py-2 bg-black text-white rounded">
          Apply Filters
        </button>
        <button className="px-4 py-2 border rounded">Reset</button>
      </div>
    </div>
  );
};

export default News;
