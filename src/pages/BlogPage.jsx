import React, { useState, useEffect } from 'react';
import { Clock, ArrowRight, BookOpen, X, Sparkles, User, Tag } from 'lucide-react';
import { blogArticles as initialBlogPosts } from '../data/blogData';
import { getBlogPosts } from '../lib/supabaseClient';

export default function BlogPage() {
  const [articles, setArticles] = useState(initialBlogPosts);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All');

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

  const categories = ['All', 'Web Tech & CRO', 'Paid Performance', 'Creative & Video'];

  const filteredArticles = activeCategory === 'All'
    ? articles
    : articles.filter(a => a.category === activeCategory);

  return (
    <div className="pt-28 pb-24 bg-[#F8FAFC]">
      
      {/* Header */}
      <section className="bg-obsidian-950 text-white py-20 border-b border-zinc-800 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-brand-600/15 rounded-full blur-[140px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-500/10 text-brand-400 text-xs font-bold border border-brand-500/20 mb-4">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Field Notes & Tactical Guides</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white mb-6">
            Growth Insights for{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-brand-500 to-indigo-400">
              Indian Founders.
            </span>
          </h1>
          <p className="text-base sm:text-lg text-zinc-300 max-w-3xl mx-auto leading-relaxed">
            Real data, conversion formulas, and budget breakdowns from the trenches of our Bengaluru studio and dev lab.
          </p>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {categories.map(c => (
              <button
                key={c}
                onClick={() => setActiveCategory(c)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeCategory === c
                    ? 'bg-brand-600 text-white shadow-md'
                    : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredArticles.map((article) => (
            <article
              key={article.slug}
              className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-lg shadow-slate-200/50 flex flex-col justify-between hover:-translate-y-1.5 transition-all duration-300 group"
            >
              <div>
                <div className="aspect-[16/10] overflow-hidden bg-slate-900 relative">
                  <img
                    src={article.coverImage}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-white/95 text-[11px] font-bold text-slate-900 shadow-sm">
                      {article.category}
                    </span>
                  </div>
                </div>

                <div className="p-7 space-y-3">
                  <div className="flex items-center gap-3 text-xs text-slate-600 font-mono">
                    <span>{article.date}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {article.readTime}
                    </span>
                  </div>

                  <h2 className="text-xl font-black text-slate-900 leading-snug group-hover:text-brand-600 transition-colors">
                    {article.title}
                  </h2>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>
              </div>

              <div className="p-7 pt-0 border-t border-slate-100 mt-4 flex items-center justify-between">
                <span className="text-[11px] font-medium text-slate-500">
                  {article.author.name}
                </span>
                <button
                  onClick={() => setSelectedArticle(article)}
                  className="text-xs font-bold text-brand-600 hover:text-brand-700 flex items-center gap-1 cursor-pointer"
                >
                  Read Full Guide <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Full Article Reading Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-3xl w-full border border-slate-200 shadow-2xl overflow-hidden my-8">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <span className="px-3 py-1 rounded-full bg-brand-50 text-brand-700 text-xs font-bold border border-brand-200">
                {selectedArticle.category}
              </span>
              <button
                onClick={() => setSelectedArticle(null)}
                className="w-8 h-8 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-8 sm:p-10 max-h-[75vh] overflow-y-auto space-y-6">
              <div className="space-y-2">
                <div className="flex items-center gap-3 text-xs text-slate-600 font-mono">
                  <span>{selectedArticle.date}</span>
                  <span>•</span>
                  <span>{selectedArticle.readTime}</span>
                  <span>•</span>
                  <span>By {selectedArticle.author.name} ({selectedArticle.author.role})</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
                  {selectedArticle.title}
                </h2>
              </div>

              <div className="aspect-video rounded-2xl overflow-hidden bg-slate-900">
                <img
                  src={selectedArticle.coverImage}
                  alt={selectedArticle.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="prose prose-slate max-w-none text-slate-700 text-sm sm:text-base leading-relaxed whitespace-pre-line">
                {selectedArticle.content}
              </div>

              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Need help applying this to your brand?</h4>
                  <p className="text-xs text-slate-600">Our Koramangala strategy team can audit your setup.</p>
                </div>
                <a
                  href="https://wa.me/919886012345?text=Hi%20LYF%20ADS,%20I%20just%20read%20your%20article%20and%20want%20to%20apply%20it%20to%20my%20business."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-brand-600 text-white font-bold text-xs"
                >
                  WhatsApp Us
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
