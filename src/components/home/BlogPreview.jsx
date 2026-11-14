import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Clock, ChevronRight } from 'lucide-react';
import { blogArticles as initialBlogPosts } from '../../data/blogData';
import { getBlogPosts } from '../../lib/supabaseClient';

export default function BlogPreview() {
  const [articles, setArticles] = useState(initialBlogPosts);

  useEffect(() => {
    async function loadData() {
      try {
        const liveBlogs = await getBlogPosts();
        if (liveBlogs && liveBlogs.length > 0) {
          setArticles(liveBlogs);
        }
      } catch (e) {}
    }
    loadData();
  }, []);

  return (
    <section className="py-24 bg-white text-slate-900 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-600 bg-brand-50 px-3 py-1 rounded-full border border-brand-200">
              Agency Field Notes
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-900">
              Latest Growth Insights & Tactics
            </h2>
            <p className="text-base text-slate-600">
              Real breakdowns from our engineering lab, video studio, and paid media dashboards in Bengaluru.
            </p>
          </div>

          <Link
            to="/blog"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-slate-300 font-bold text-xs sm:text-sm text-slate-800 shadow-sm transition-all hover:translate-x-0.5 shrink-0"
          >
            <span>Read All Articles</span>
            <ChevronRight className="w-4 h-4 text-brand-600" />
          </Link>
        </div>

        {/* 3 Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.slice(0, 3).map((article) => (
            <article
              key={article.slug}
              className="bg-slate-50/70 border border-slate-200 rounded-3xl overflow-hidden flex flex-col justify-between hover:bg-white hover:border-slate-300 hover:shadow-xl transition-all duration-300 group"
            >
              <div>
                <div className="aspect-[16/10] overflow-hidden bg-slate-900 relative">
                  <img
                    src={article.coverImage || article.cover_image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                    loading="lazy"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-[11px] font-bold text-slate-900 shadow-sm">
                      {article.category}
                    </span>
                  </div>
                </div>

                <div className="p-6 sm:p-7 space-y-3">
                  <div className="flex items-center gap-3 text-xs text-slate-600 font-mono">
                    <span>{article.date || 'Nov 2026'}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {article.readTime || article.read_time}
                    </span>
                  </div>

                  <h3 className="text-lg font-black text-slate-900 leading-snug group-hover:text-brand-600 transition-colors">
                    {article.title}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                    {article.excerpt}
                  </p>
                </div>
              </div>

              <div className="p-6 sm:p-7 pt-0 border-t border-slate-200/60 mt-4 flex items-center justify-between">
                <span className="text-[11px] font-medium text-slate-500">
                  By {article.author?.name || article.author_name || 'LYF ADS'}
                </span>
                <Link
                  to={`/blog#${article.slug}`}
                  className="text-xs font-bold text-brand-600 hover:text-brand-700 flex items-center gap-1"
                >
                  Read Article <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

