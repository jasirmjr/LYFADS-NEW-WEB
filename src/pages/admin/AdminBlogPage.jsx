import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Trash2, 
  Edit, 
  Search, 
  X, 
  Upload, 
  Sparkles, 
  BookOpen, 
  Clock, 
  Eye, 
  ArrowRight,
  FileText
} from 'lucide-react';
import { getBlogPosts, saveBlogPost, deleteBlogPost, uploadAsset } from '../../lib/supabaseClient';

export default function AdminBlogPage() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingBlog, setEditingBlog] = useState(null);
  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [previewMode, setPreviewMode] = useState(false);

  const initialForm = {
    title: '',
    slug: '',
    read_time: '6 min read',
    category: 'Web Tech & CRO',
    excerpt: '',
    content: '',
    cover_image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    author_name: 'Nikhil Shetty',
    author_role: 'Head of Engineering at LYF ADS',
    status: 'published'
  };

  const [form, setForm] = useState(initialForm);

  const loadBlogs = async () => {
    setLoading(true);
    try {
      const data = await getBlogPosts();
      setBlogs(data);
    } catch (err) {
      console.error('Error fetching blogs', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBlogs();
  }, []);

  const openCreateModal = () => {
    setEditingBlog(null);
    setForm(initialForm);
    setPreviewMode(false);
    setModalOpen(true);
  };

  const openEditModal = (blog) => {
    setEditingBlog(blog);
    setForm({
      title: blog.title || '',
      slug: blog.slug || '',
      read_time: blog.readTime || blog.read_time || '5 min read',
      category: blog.category || 'Web Tech & CRO',
      excerpt: blog.excerpt || '',
      content: blog.content || '',
      cover_image: blog.coverImage || blog.cover_image || '',
      author_name: blog.author?.name || blog.author_name || 'LYF ADS Team',
      author_role: blog.author?.role || blog.author_role || 'Bengaluru HQ',
      status: blog.status || 'published'
    });
    setPreviewMode(false);
    setModalOpen(true);
  };

  const handleTitleChange = (e) => {
    const val = e.target.value;
    if (!editingBlog) {
      const generatedSlug = val.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
      setForm(prev => ({ ...prev, title: val, slug: generatedSlug }));
    } else {
      setForm(prev => ({ ...prev, title: val }));
    }
  };

  const handleImageFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadingImage(true);
      try {
        const publicUrl = await uploadAsset(file);
        setForm(prev => ({ ...prev, cover_image: publicUrl }));
      } catch (err) {
        alert('Image upload failed: ' + err.message);
      } finally {
        setUploadingImage(false);
      }
    }
  };

  const handleDelete = async (slug) => {
    if (window.confirm('Delete this blog post?')) {
      try {
        await deleteBlogPost(slug);
        await loadBlogs();
      } catch (err) {
        alert('Delete failed: ' + err.message);
      }
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        title: form.title,
        slug: form.slug,
        read_time: form.read_time,
        readTime: form.read_time,
        category: form.category,
        excerpt: form.excerpt,
        content: form.content,
        cover_image: form.cover_image,
        coverImage: form.cover_image,
        author_name: form.author_name,
        author_role: form.author_role,
        author: {
          name: form.author_name,
          role: form.author_role
        },
        status: form.status,
        date: 'Nov 2026'
      };

      await saveBlogPost(payload);
      setModalOpen(false);
      await loadBlogs();
    } catch (err) {
      alert('Save blog failed: ' + err.message);
    } finally {
      setSaving(false);
    }
  };

  const filtered = blogs.filter(b => 
    b.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    b.category?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-800">
        <div>
          <h1 className="text-2xl font-black text-white">Blog Articles & Insights</h1>
          <p className="text-xs text-zinc-400">Author, edit, and publish domain guides for founders</p>
        </div>

        <button
          onClick={openCreateModal}
          className="px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer shadow-lg shadow-brand-600/30 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Write New Article</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
        <input
          type="text"
          placeholder="Search by article title or category..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-brand-500"
        />
      </div>

      {/* Blogs List */}
      <div className="bg-zinc-900/80 border border-zinc-800 rounded-3xl overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-xs text-zinc-500">Loading articles...</div>
        ) : filtered.length === 0 ? (
          <div className="p-12 text-center text-xs text-zinc-500">No blog posts found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-zinc-800 text-zinc-400 font-mono text-[11px] bg-zinc-950/40">
                  <th className="py-3.5 px-6">Article</th>
                  <th className="py-3.5 px-4">Category</th>
                  <th className="py-3.5 px-4">Author</th>
                  <th className="py-3.5 px-4">Read Time</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800 text-zinc-300">
                {filtered.map((b) => (
                  <tr key={b.slug} className="hover:bg-zinc-950/40">
                    <td className="py-4 px-6 max-w-sm">
                      <div className="flex items-center gap-3">
                        <img 
                          src={b.coverImage || b.cover_image} 
                          alt={b.title}
                          className="w-12 h-10 rounded-lg object-cover bg-zinc-800 shrink-0" 
                        />
                        <div className="min-w-0">
                          <h4 className="text-white font-bold truncate">{b.title}</h4>
                          <span className="text-[11px] text-zinc-500 block">/blog#{b.slug}</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4 font-medium">{b.category}</td>
                    <td className="py-4 px-4 text-zinc-400">
                      {b.author?.name || b.author_name || 'LYF ADS'}
                    </td>
                    <td className="py-4 px-4 font-mono text-zinc-400">
                      {b.readTime || b.read_time}
                    </td>
                    <td className="py-4 px-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                        (b.status || 'published') === 'published'
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                          : 'bg-zinc-800 text-zinc-400'
                      }`}>
                        {b.status || 'published'}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => openEditModal(b)}
                          className="p-2 rounded-lg bg-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-700 transition-colors"
                          title="Edit"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDelete(b.slug)}
                          className="p-2 rounded-lg bg-zinc-800 text-rose-400 hover:bg-rose-500/20 transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add / Edit Blog Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-zinc-900 border border-zinc-700 rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-y-auto p-6 sm:p-8 space-y-6 my-6">
            
            <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
              <h3 className="text-lg font-black text-white">
                {editingBlog ? 'Edit Blog Article' : 'Write New Article'}
              </h3>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPreviewMode(!previewMode)}
                  className="px-3 py-1.5 rounded-lg bg-zinc-800 text-zinc-300 hover:text-white text-xs font-bold flex items-center gap-1.5"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>{previewMode ? 'Edit Mode' : 'Live Preview'}</span>
                </button>
                <button
                  onClick={() => setModalOpen(false)}
                  className="p-1.5 rounded-lg bg-zinc-800 text-zinc-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {previewMode ? (
              <div className="space-y-6 p-4 bg-zinc-950 rounded-2xl border border-zinc-800 text-zinc-200">
                <div className="space-y-2">
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-bold bg-brand-500/20 text-brand-400">
                    {form.category}
                  </span>
                  <h2 className="text-2xl font-black text-white">{form.title}</h2>
                  <p className="text-xs text-zinc-400">By {form.author_name} ({form.author_role}) • {form.read_time}</p>
                </div>
                {form.cover_image && (
                  <img src={form.cover_image} alt="" className="w-full max-h-60 object-cover rounded-xl" />
                )}
                <div className="prose prose-invert max-w-none text-xs sm:text-sm whitespace-pre-line leading-relaxed text-zinc-300">
                  {form.content}
                </div>
              </div>
            ) : (
              <form onSubmit={handleSave} className="space-y-4">
                <div>
                  <label className="text-xs font-semibold text-zinc-300 block mb-1">Article Headline *</label>
                  <input
                    type="text"
                    required
                    value={form.title}
                    onChange={handleTitleChange}
                    placeholder="e.g. How Much Does a High-Converting Website Cost in India in 2026?"
                    className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3.5 py-2.5 text-xs text-white"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-zinc-300 block mb-1">URL Slug *</label>
                    <input
                      type="text"
                      required
                      value={form.slug}
                      onChange={(e) => setForm({...form, slug: e.target.value})}
                      placeholder="e.g. website-cost-india-2026"
                      className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3.5 py-2 text-xs text-white font-mono"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-zinc-300 block mb-1">Category</label>
                    <select
                      value={form.category}
                      onChange={(e) => setForm({...form, category: e.target.value})}
                      className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3.5 py-2 text-xs text-white"
                    >
                      <option>Web Tech & CRO</option>
                      <option>Paid Performance</option>
                      <option>Creative & Video</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-zinc-300 block mb-1">Status</label>
                    <select
                      value={form.status}
                      onChange={(e) => setForm({...form, status: e.target.value})}
                      className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3.5 py-2 text-xs text-white"
                    >
                      <option value="published">Published</option>
                      <option value="draft">Draft</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-zinc-300 block mb-1">Read Time</label>
                    <input
                      type="text"
                      value={form.read_time}
                      onChange={(e) => setForm({...form, read_time: e.target.value})}
                      placeholder="6 min read"
                      className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3.5 py-2 text-xs text-white"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-zinc-300 block mb-1">Author Name</label>
                    <input
                      type="text"
                      value={form.author_name}
                      onChange={(e) => setForm({...form, author_name: e.target.value})}
                      placeholder="e.g. Sahana Hegde"
                      className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3.5 py-2 text-xs text-white"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-zinc-300 block mb-1">Author Role</label>
                    <input
                      type="text"
                      value={form.author_role}
                      onChange={(e) => setForm({...form, author_role: e.target.value})}
                      placeholder="e.g. Creative Director"
                      className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3.5 py-2 text-xs text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-zinc-300 block mb-1">Cover Image</label>
                  <div className="flex gap-2">
                    <input
                      type="url"
                      value={form.cover_image}
                      onChange={(e) => setForm({...form, cover_image: e.target.value})}
                      placeholder="https://images.unsplash.com/..."
                      className="flex-1 bg-zinc-950 border border-zinc-700 rounded-xl px-3.5 py-2 text-xs text-white"
                    />
                    <label className="px-3.5 py-2 rounded-xl bg-zinc-800 border border-zinc-700 hover:bg-zinc-700 text-xs font-bold text-zinc-300 flex items-center gap-1.5 cursor-pointer">
                      <Upload className="w-3.5 h-3.5" />
                      <span>{uploadingImage ? 'Uploading...' : 'Upload'}</span>
                      <input type="file" accept="image/*" onChange={handleImageFileChange} className="hidden" />
                    </label>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-zinc-300 block mb-1">Summary / Excerpt *</label>
                  <textarea
                    rows="2"
                    required
                    value={form.excerpt}
                    onChange={(e) => setForm({...form, excerpt: e.target.value})}
                    placeholder="Brief 1-2 sentence preview for search & social previews..."
                    className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3.5 py-2 text-xs text-white"
                  ></textarea>
                </div>

                <div>
                  <label className="text-xs font-semibold text-zinc-300 block mb-1">Full Article Body (Markdown / Plain Text) *</label>
                  <textarea
                    rows="8"
                    required
                    value={form.content}
                    onChange={(e) => setForm({...form, content: e.target.value})}
                    placeholder="Write your article insights, subheadings (###), and tactical points here..."
                    className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3.5 py-2 text-xs text-white font-mono leading-relaxed"
                  ></textarea>
                </div>

                {/* Actions */}
                <div className="pt-4 border-t border-zinc-800 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="px-4 py-2 rounded-xl bg-zinc-800 text-zinc-300 text-xs font-bold hover:bg-zinc-700"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="px-6 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold shadow-md shadow-brand-600/30 flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>{saving ? 'Publishing...' : 'Save & Publish'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
