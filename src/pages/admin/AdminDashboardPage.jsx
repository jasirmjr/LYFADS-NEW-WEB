import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Briefcase, 
  BookOpen, 
  Tags, 
  Inbox, 
  Sparkles, 
  ArrowRight, 
  Plus, 
  MessageCircle, 
  Phone, 
  Clock, 
  Database,
  CheckCircle2,
  AlertTriangle,
  Code2,
  Copy,
  ExternalLink
} from 'lucide-react';
import { getCaseStudies, getBlogPosts, getCategories, getLeads, isSupabaseConfigured } from '../../lib/supabaseClient';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState({
    workCount: 0,
    blogCount: 0,
    categoryCount: 0,
    leadCount: 0,
    newLeadsCount: 0
  });
  const [recentLeads, setRecentLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [copiedSql, setCopiedSql] = useState(false);

  const isLive = isSupabaseConfigured();

  useEffect(() => {
    async function loadStats() {
      setLoading(true);
      try {
        const [works, blogs, categories, leads] = await Promise.all([
          getCaseStudies(),
          getBlogPosts(),
          getCategories(),
          getLeads()
        ]);

        const newLeads = leads.filter(l => l.status === 'new');

        setStats({
          workCount: works.length,
          blogCount: blogs.length,
          categoryCount: categories.length,
          leadCount: leads.length,
          newLeadsCount: newLeads.length
        });

        setRecentLeads(leads.slice(0, 5));
      } catch (err) {
        console.error('Error loading dashboard stats', err);
      } finally {
        setLoading(false);
      }
    }
    loadStats();
  }, []);

  const handleCopySqlHint = () => {
    navigator.clipboard.writeText('supabase_schema.sql');
    setCopiedSql(true);
    setTimeout(() => setCopiedSql(false), 2000);
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      
      {/* Top Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-brand-500/10 text-brand-400 border border-brand-500/20 mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Bengaluru HQ Admin Dashboard</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Content & Lead Management System
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400">
            Publish client case studies, author blogs, adjust taxonomy, and manage incoming inquiries.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/admin/work"
            className="px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs flex items-center gap-1.5 transition-colors shadow-lg shadow-brand-600/30"
          >
            <Plus className="w-4 h-4" />
            <span>Add Case Study</span>
          </Link>

          <Link
            to="/admin/blogs"
            className="px-4 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-bold text-xs flex items-center gap-1.5 transition-colors border border-zinc-700"
          >
            <Plus className="w-4 h-4" />
            <span>Write Blog</span>
          </Link>
        </div>
      </div>

      {/* Supabase Status / Guidance Banner */}
      {!isLive ? (
        <div className="p-6 rounded-3xl bg-amber-500/10 border border-amber-500/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-amber-200">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-sm font-bold text-amber-300">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              <span>Running in Local Storage Preview Mode</span>
            </div>
            <p className="text-xs text-amber-200/80 max-w-2xl leading-relaxed">
              Your edits are saving to your browser's LocalStorage. To connect your live cloud database, run the included <code className="bg-black/30 px-2 py-0.5 rounded font-mono text-amber-300">supabase_schema.sql</code> in your Supabase SQL Editor and add <code className="bg-black/30 px-2 py-0.5 rounded font-mono text-amber-300">VITE_SUPABASE_URL</code> and <code className="bg-black/30 px-2 py-0.5 rounded font-mono text-amber-300">VITE_SUPABASE_ANON_KEY</code> to your <code className="bg-black/30 px-2 py-0.5 rounded font-mono text-amber-300">.env</code> file.
            </p>
          </div>
          <button
            onClick={handleCopySqlHint}
            className="px-4 py-2 rounded-xl bg-amber-500 text-black font-bold text-xs flex items-center gap-1.5 hover:bg-amber-400 transition-colors shrink-0 cursor-pointer"
          >
            <Copy className="w-3.5 h-3.5" />
            <span>{copiedSql ? 'Filename Copied!' : 'Copy Schema Filename'}</span>
          </button>
        </div>
      ) : (
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-between text-xs text-emerald-300">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span><strong>Supabase Cloud Active:</strong> All changes sync directly to PostgreSQL and project-assets storage bucket.</span>
          </div>
        </div>
      )}

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <Link 
          to="/admin/work"
          className="bg-zinc-900/80 border border-zinc-800 hover:border-brand-500/50 p-6 rounded-2xl flex flex-col justify-between transition-all group"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-400">
              Case Studies
            </span>
            <div className="w-9 h-9 rounded-xl bg-blue-500/10 text-brand-400 flex items-center justify-center">
              <Briefcase className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-3xl font-black text-white">{stats.workCount}</div>
            <p className="text-xs text-zinc-500 mt-1 group-hover:text-brand-400 transition-colors">
              Manage portfolio items →
            </p>
          </div>
        </Link>

        <Link 
          to="/admin/blogs"
          className="bg-zinc-900/80 border border-zinc-800 hover:border-brand-500/50 p-6 rounded-2xl flex flex-col justify-between transition-all group"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-400">
              Blog Articles
            </span>
            <div className="w-9 h-9 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center">
              <BookOpen className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-3xl font-black text-white">{stats.blogCount}</div>
            <p className="text-xs text-zinc-500 mt-1 group-hover:text-purple-400 transition-colors">
              Manage articles & guides →
            </p>
          </div>
        </Link>

        <Link 
          to="/admin/categories"
          className="bg-zinc-900/80 border border-zinc-800 hover:border-brand-500/50 p-6 rounded-2xl flex flex-col justify-between transition-all group"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-400">
              Categories & Tags
            </span>
            <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center">
              <Tags className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-3xl font-black text-white">{stats.categoryCount}</div>
            <p className="text-xs text-zinc-500 mt-1 group-hover:text-amber-400 transition-colors">
              Pillars & industries →
            </p>
          </div>
        </Link>

        <Link 
          to="/admin/leads"
          className="bg-zinc-900/80 border border-zinc-800 hover:border-emerald-500/50 p-6 rounded-2xl flex flex-col justify-between transition-all group"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-400">
              Inquiries & Leads
            </span>
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center relative">
              <Inbox className="w-4 h-4" />
              {stats.newLeadsCount > 0 && (
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-400 rounded-full animate-ping"></span>
              )}
            </div>
          </div>
          <div>
            <div className="text-3xl font-black text-white flex items-baseline gap-2">
              {stats.leadCount}
              {stats.newLeadsCount > 0 && (
                <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                  {stats.newLeadsCount} New
                </span>
              )}
            </div>
            <p className="text-xs text-zinc-500 mt-1 group-hover:text-emerald-400 transition-colors">
              View incoming proposals →
            </p>
          </div>
        </Link>
      </div>

      {/* Recent Leads Table */}
      <div className="bg-zinc-900/80 border border-zinc-800 rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
          <div>
            <h3 className="text-lg font-black text-white">Recent Proposal Submissions</h3>
            <p className="text-xs text-zinc-400">Incoming inquiries from your website forms & estimator</p>
          </div>
          <Link
            to="/admin/leads"
            className="text-xs font-bold text-brand-400 hover:text-brand-300 flex items-center gap-1"
          >
            <span>View All Leads</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {recentLeads.length === 0 ? (
          <div className="text-center py-10 text-zinc-500 text-xs">
            No leads received yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-zinc-800 text-zinc-400 font-mono text-[11px]">
                  <th className="pb-3">Client / Brand</th>
                  <th className="pb-3">Phone / WhatsApp</th>
                  <th className="pb-3">Service Needed</th>
                  <th className="pb-3">Budget Tier</th>
                  <th className="pb-3">Status</th>
                  <th className="pb-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800 text-zinc-300">
                {recentLeads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-zinc-950/40">
                    <td className="py-3.5">
                      <strong className="text-white block font-bold">{lead.name}</strong>
                      <span className="text-[11px] text-zinc-500">{lead.company || 'Direct Client'}</span>
                    </td>
                    <td className="py-3.5 font-mono">{lead.phone}</td>
                    <td className="py-3.5 max-w-xs truncate">{lead.service}</td>
                    <td className="py-3.5 font-semibold text-emerald-400">{lead.budget}</td>
                    <td className="py-3.5">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                        lead.status === 'new' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' :
                        lead.status === 'contacted' ? 'bg-blue-500/20 text-brand-400 border border-blue-500/30' :
                        'bg-zinc-800 text-zinc-400'
                      }`}>
                        {lead.status}
                      </span>
                    </td>
                    <td className="py-3.5 text-right">
                      <a
                        href={`https://wa.me/${lead.phone.replace(/[^0-9]/g, '')}?text=Hi%20${encodeURIComponent(lead.name)},%20this%20is%20LYF%20ADS%20Bengaluru%20regarding%20your%20inquiry.`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-green-600/20 text-green-400 hover:bg-green-600 hover:text-white transition-colors text-xs font-bold"
                      >
                        <MessageCircle className="w-3 h-3" />
                        <span>WhatsApp</span>
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
}
