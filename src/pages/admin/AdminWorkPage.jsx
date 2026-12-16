import React, { useState } from 'react';
import { ChevronRight, Plus, FolderOpen, Film, AlertTriangle, ExternalLink } from 'lucide-react';
import { workCategories as defaultWorkCategories } from '../../data/worksData';
import { useAdminDocument } from '../../components/admin/useAdminDocument';
import { TextField, MediaField, Modal, RowActions, PublishBar, move, slugify } from '../../components/admin/AdminFields';

// Fields the public /work page actually shows, per level.
const FORMS = {
  category: {
    noun: 'category',
    fields: [
      { key: 'title', label: 'Category name', required: true, placeholder: 'COMMERCIAL' },
      { key: 'id', label: 'URL slug', slug: true, hint: 'Used in the page address: /work/<slug>. Letters, numbers and dashes.' },
      { key: 'tagline', label: 'Tagline', placeholder: 'Cinema-grade brand films & commercials' },
      { key: 'description', label: 'Description', multiline: true },
      { key: 'coverImage', label: 'Cover image', media: 'image/*', hint: 'Shown before the video loads.' },
      { key: 'featuredVideo', label: 'Card video', media: 'video/*', hint: 'Plays on the category card on /work.' },
    ],
  },
  sub: {
    noun: 'sub-category',
    fields: [
      { key: 'title', label: 'Sub-category name', required: true, placeholder: 'KERALA BLASTERS' },
      { key: 'slug', label: 'URL slug', slug: true, hint: 'Used in the page address: /work/<category>/<slug>.' },
      { key: 'eyebrow', label: 'Small heading', placeholder: 'Sports & Influencer Campaigns' },
      { key: 'description', label: 'Description', multiline: true },
      { key: 'coverImage', label: 'Cover image', media: 'image/*' },
      { key: 'videoUrl', label: 'Cover video (optional)', media: 'video/*', hint: 'If set, plays instead of the cover image.' },
    ],
  },
  work: {
    noun: 'work',
    fields: [
      { key: 'client', label: 'Client', required: true, placeholder: 'Kerala Blasters FC' },
      { key: 'title', label: 'Work title', required: true, placeholder: 'Home Match Influencer Campaign' },
      { key: 'subtext', label: 'Small caption', placeholder: 'CLICK TO PLAY PRODUCTION VIDEO' },
      { key: 'coverImage', label: 'Thumbnail image', media: 'image/*' },
      { key: 'videoUrl', label: 'Video', media: 'video/*', hint: 'Plays in the thumbnail and opens full-screen when clicked.' },
    ],
  },
};

const thumbOf = (item) => item?.coverImage || item?.image || item?.works?.[0]?.coverImage || item?.collage?.[0]?.image || '';

function Thumb({ src, video }) {
  return (
    <div className="w-20 h-14 rounded-lg bg-slate-800 overflow-hidden shrink-0 flex items-center justify-center">
      {src ? (
        <img src={src} alt="" className="w-full h-full object-cover" />
      ) : video ? (
        <video src={video} muted playsInline className="w-full h-full object-cover" />
      ) : (
        <FolderOpen className="w-5 h-5 text-slate-600" />
      )}
    </div>
  );
}

function EditModal({ level, initial, siblings, onSave, onClose, folder }) {
  const form = FORMS[level];
  const isNew = !initial;
  const [values, setValues] = useState(() => initial || {});
  const [error, setError] = useState('');
  const slugKey = form.fields.find((f) => f.slug)?.key;

  const set = (key, v) =>
    setValues((prev) => {
      const next = { ...prev, [key]: v };
      // Fill the slug from the name while creating, until the slug is edited by hand.
      if (isNew && slugKey && key === 'title' && (!prev[slugKey] || prev[slugKey] === slugify(prev.title))) {
        next[slugKey] = slugify(v);
      }
      return next;
    });

  const submit = () => {
    for (const f of form.fields) {
      if (f.required && !String(values[f.key] || '').trim()) return setError(`${f.label} is required.`);
    }
    const out = { ...values };
    if (slugKey) {
      out[slugKey] = slugify(out[slugKey] || out.title);
      if (!out[slugKey]) return setError('URL slug is required.');
      const taken = siblings.some((s) => s !== initial && (s.id === out[slugKey] || s.slug === out[slugKey]));
      if (taken) return setError(`Another ${form.noun} already uses the slug "${out[slugKey]}".`);
      out.id = out[slugKey];
      out.slug = out[slugKey];
    }
    if (level === 'work' && !out.id) out.id = `${slugify(out.title) || 'work'}-${Date.now().toString(36)}`;
    if (level === 'work') out.hasVideo = Boolean(out.videoUrl);
    onSave(out);
  };

  return (
    <Modal title={`${isNew ? 'Add' : 'Edit'} ${form.noun}`} onClose={onClose} onSubmit={submit} submitLabel={isNew ? 'Add' : 'Save'}>
      {error && <p className="text-xs text-rose-400 font-semibold">{error}</p>}
      {form.fields.map((f) =>
        f.media ? (
          <MediaField key={f.key} label={f.label} value={values[f.key]} onChange={(v) => set(f.key, v)} accept={f.media} folder={folder} hint={f.hint} />
        ) : (
          <TextField
            key={f.key}
            label={f.label}
            value={values[f.key]}
            onChange={(v) => set(f.key, v)}
            multiline={f.multiline}
            required={f.required}
            placeholder={f.placeholder}
            hint={f.hint}
          />
        )
      )}
      <p className="text-[11px] text-slate-500">
        Changes appear on the website after you click <strong>Publish to website</strong>.
      </p>
    </Modal>
  );
}

export default function AdminWorkPage() {
  const doc = useAdminDocument('works', defaultWorkCategories);
  const [catId, setCatId] = useState(null);
  const [subId, setSubId] = useState(null);
  const [editing, setEditing] = useState(null); // { level, index } index -1 = new

  if (doc.loadError) {
    return (
      <div className="max-w-xl p-5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm space-y-3">
        <p className="font-semibold">Could not load the work page content: {doc.loadError}</p>
        <button onClick={doc.reload} className="px-3 py-1.5 rounded-lg bg-slate-800 text-white text-xs font-bold">Try again</button>
      </div>
    );
  }
  if (!doc.draft) return <p className="text-sm text-slate-400">Loading…</p>;

  const categories = doc.draft;
  const catIndex = categories.findIndex((c) => c.id === catId);
  const category = categories[catIndex];
  const subs = category?.subCategories || [];
  const subIndex = subs.findIndex((s) => s.id === subId);
  const sub = subs[subIndex];
  const works = sub?.works || [];

  // Apply a change to the draft without mutating the published copy.
  const update = (fn) =>
    doc.setDraft((prev) => {
      const next = JSON.parse(JSON.stringify(prev));
      fn(next);
      return next;
    });

  const listFor = (level, draft) => {
    if (level === 'category') return draft;
    const c = draft[catIndex];
    if (level === 'sub') return (c.subCategories ||= []);
    return (c.subCategories[subIndex].works ||= []);
  };

  const currentList = (level) => (level === 'category' ? categories : level === 'sub' ? subs : works);

  const saveItem = (level, index, values) => {
    update((draft) => {
      const list = listFor(level, draft);
      if (index === -1) {
        const fresh =
          level === 'category'
            ? { eyebrow: 'CATEGORY', subCategories: [], ...values }
            : level === 'sub'
              ? { works: [], ...values }
              : values;
        list.push(fresh);
      } else {
        list[index] = { ...list[index], ...values };
      }
    });
    // Keep the open category / sub-category selected if its slug changed.
    if (level === 'category' && index === catIndex) setCatId(values.id);
    if (level === 'sub' && index === subIndex) setSubId(values.id);
    setEditing(null);
  };

  const removeItem = (level, index, name) => {
    const extra = level === 'category' ? ' and all its sub-categories and works' : level === 'sub' ? ' and all its works' : '';
    if (!window.confirm(`Delete "${name}"${extra}? This happens on the website when you publish.`)) return;
    update((draft) => {
      listFor(level, draft).splice(index, 1);
    });
  };

  const reorder = (level, from, to) =>
    update((draft) => {
      const list = listFor(level, draft);
      const moved = move(list, from, to);
      list.splice(0, list.length, ...moved);
    });

  const rows = (level, items, open) =>
    items.map((item, i) => (
      <div key={item.id || i} className="flex items-center gap-3 p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700">
        <Thumb src={thumbOf(item)} video={item.videoUrl || item.featuredVideo} />
        <button type="button" onClick={open ? () => open(item) : () => setEditing({ level, index: i })} className="flex-1 min-w-0 text-left group">
          {level === 'work' && <p className="text-[11px] font-bold uppercase tracking-wider text-brand-400 truncate">{item.client}</p>}
          <p className="text-sm font-bold text-white truncate group-hover:text-brand-400">{item.title || '(untitled)'}</p>
          <p className="text-[11px] text-slate-500 truncate">
            {level === 'category' && `${item.subCategories?.length || 0} sub-categories · /work/${item.id}`}
            {level === 'sub' && `${item.works?.length || 0} works · /work/${category.id}/${item.slug || item.id}`}
            {level === 'work' && (item.videoUrl ? 'Video' : 'Image only')}
          </p>
        </button>
        {open && (
          <button type="button" onClick={() => open(item)} className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold text-slate-300 hover:bg-slate-800">
            Open <ChevronRight className="w-3.5 h-3.5" />
          </button>
        )}
        <RowActions
          onUp={i > 0 ? () => reorder(level, i, i - 1) : null}
          onDown={i < items.length - 1 ? () => reorder(level, i, i + 1) : null}
          onEdit={() => setEditing({ level, index: i })}
          onDelete={() => removeItem(level, i, item.title || item.client)}
        />
      </div>
    ));

  const addButton = (level, label) => (
    <button
      type="button"
      onClick={() => setEditing({ level, index: -1 })}
      className="w-full flex items-center justify-center gap-2 p-3 rounded-xl border-2 border-dashed border-slate-700 text-slate-400 hover:text-white hover:border-brand-500 text-sm font-semibold"
    >
      <Plus className="w-4 h-4" /> {label}
    </button>
  );

  const crumb = (label, onClick) => (
    <button type="button" onClick={onClick} className="hover:text-white">
      {label}
    </button>
  );

  const level = !category ? 'category' : !sub ? 'sub' : 'work';
  const folder = category ? `work-${category.id}` : 'work';

  return (
    <div className="max-w-4xl">
      <PublishBar
        title="Work Page"
        subtitle="Categories, sub-categories and works shown on /work"
        dirty={doc.dirty}
        saving={doc.saving}
        savedAt={doc.savedAt}
        error={doc.error}
        onPublish={doc.publish}
        onDiscard={doc.discard}
      />

      {doc.isBuiltIn && (
        <div className="mb-5 p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs flex gap-2">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>Nothing has been published from the admin panel yet, so this shows the website&apos;s current built-in works. Your first publish saves them to R2 with your changes.</span>
        </div>
      )}

      <nav className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-slate-400 mb-4">
        {crumb('All categories', () => { setCatId(null); setSubId(null); })}
        {category && (
          <>
            <ChevronRight className="w-3.5 h-3.5" />
            {crumb(category.title, () => setSubId(null))}
          </>
        )}
        {sub && (
          <>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-white">{sub.title}</span>
          </>
        )}
      </nav>

      {/* Details card for the open category / sub-category */}
      {(sub || category) && (
        <div className="mb-5 p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-center gap-4">
          <Thumb src={thumbOf(sub || category)} video={(sub || category).videoUrl || (sub || category).featuredVideo} />
          <div className="flex-1 min-w-0">
            <p className="text-[11px] uppercase tracking-wider text-slate-500 font-bold">{sub ? 'Sub-category' : 'Category'}</p>
            <h2 className="text-lg font-black text-white truncate">{(sub || category).title}</h2>
            <p className="text-xs text-slate-400 line-clamp-2">{(sub || category).description || (sub || category).tagline}</p>
          </div>
          <a
            href={sub ? `/work/${category.id}/${sub.slug || sub.id}` : `/work/${category.id}`}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
            title="View on website"
          >
            <ExternalLink className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={() => setEditing(sub ? { level: 'sub', index: subIndex } : { level: 'category', index: catIndex })}
            className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold"
          >
            Edit details
          </button>
        </div>
      )}

      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-2">
        {level === 'category' ? 'Categories' : level === 'sub' ? 'Sub-categories' : (<><Film className="w-3.5 h-3.5" /> Works</>)}
      </h3>
      <div className="space-y-2">
        {level === 'category' && rows('category', categories, (c) => setCatId(c.id))}
        {level === 'sub' && rows('sub', subs, (s) => setSubId(s.id))}
        {level === 'work' && rows('work', works)}
        {addButton(level, level === 'category' ? 'Add category' : level === 'sub' ? 'Add sub-category' : 'Add work')}
      </div>

      {editing && (
        <EditModal
          level={editing.level}
          initial={editing.index === -1 ? null : currentList(editing.level)[editing.index]}
          siblings={currentList(editing.level)}
          folder={folder}
          onClose={() => setEditing(null)}
          onSave={(values) => saveItem(editing.level, editing.index, values)}
        />
      )}
    </div>
  );
}
