import React, { useRef, useState } from 'react';
import { Plus, Star, Upload, Loader2, ArrowLeft, ArrowRight, X, ImageIcon, AlertTriangle } from 'lucide-react';
import { defaultPortfolio } from '../../data/portfolioData';
import { useAdminDocument } from '../../components/admin/useAdminDocument';
import { TextField, Modal, RowActions, PublishBar, move, slugify, useUploader } from '../../components/admin/AdminFields';

function ImagesEditor({ images, onChange, folder }) {
  const inputRef = useRef(null);
  const { upload, uploading, error } = useUploader(folder);
  const [pasted, setPasted] = useState('');

  const onFiles = async (e) => {
    const files = Array.from(e.target.files || []);
    e.target.value = '';
    const added = [];
    // One at a time keeps the order the files were picked in.
    for (const file of files) {
      const url = await upload(file);
      if (url) added.push({ url, caption: '' });
    }
    if (added.length) onChange([...images, ...added]);
  };

  const setAt = (i, patch) => onChange(images.map((img, j) => (j === i ? { ...img, ...patch } : img)));

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-semibold text-slate-300">
          Images <span className="text-slate-500 font-normal">({images.length}, shown in this order, changing automatically)</span>
        </span>
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-600 hover:bg-brand-500 disabled:opacity-60 text-white text-xs font-bold"
        >
          {uploading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
          {uploading ? 'Uploading…' : 'Upload images'}
        </button>
        <input ref={inputRef} type="file" accept="image/*" multiple className="hidden" onChange={onFiles} />
      </div>
      {error && <p className="text-[11px] text-rose-400 mb-2">{error}</p>}

      {images.length === 0 ? (
        <div className="p-6 rounded-xl border-2 border-dashed border-slate-700 text-center text-xs text-slate-500">
          <ImageIcon className="w-6 h-6 mx-auto mb-1 text-slate-600" />
          No images yet. Upload the workflow and output images for this project.
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {images.map((img, i) => (
            <div key={`${img.url}-${i}`} className="rounded-xl bg-slate-950 border border-slate-800 overflow-hidden">
              <div className="relative aspect-[4/5] bg-slate-800">
                <img src={img.url} alt="" className="w-full h-full object-cover" />
                <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-black/60 text-white text-[10px] font-bold">{i + 1}</span>
                <div className="absolute top-1.5 right-1.5 flex gap-1">
                  <button type="button" disabled={i === 0} onClick={() => onChange(move(images, i, i - 1))} className="p-1 rounded bg-black/60 text-white disabled:opacity-30" title="Move earlier">
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </button>
                  <button type="button" disabled={i === images.length - 1} onClick={() => onChange(move(images, i, i + 1))} className="p-1 rounded bg-black/60 text-white disabled:opacity-30" title="Move later">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button type="button" onClick={() => onChange(images.filter((_, j) => j !== i))} className="p-1 rounded bg-black/60 text-white hover:bg-rose-600" title="Remove">
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              <input
                value={img.caption || ''}
                onChange={(e) => setAt(i, { caption: e.target.value })}
                placeholder="Step name (optional)"
                className="w-full bg-transparent px-2 py-1.5 text-[11px] text-white placeholder-slate-600 focus:outline-none"
              />
            </div>
          ))}
        </div>
      )}

      <div className="flex gap-2 mt-3">
        <input
          value={pasted}
          onChange={(e) => setPasted(e.target.value)}
          placeholder="…or paste an image URL"
          className="flex-1 bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500"
        />
        <button
          type="button"
          disabled={!pasted.trim()}
          onClick={() => {
            onChange([...images, { url: pasted.trim(), caption: '' }]);
            setPasted('');
          }}
          className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-white text-xs font-bold"
        >
          Add
        </button>
      </div>
    </div>
  );
}

function ProjectModal({ initial, siblings, onSave, onClose }) {
  const [values, setValues] = useState(() => initial || { client: '', title: '', category: '', images: [] });
  const [error, setError] = useState('');
  const set = (key, v) => setValues((p) => ({ ...p, [key]: v }));

  const submit = () => {
    if (!values.client?.trim()) return setError('Client / project name is required.');
    if (!values.images?.length) return setError('Add at least one image.');
    let id = values.id || slugify(values.client) || 'project';
    if (!values.id) {
      const base = id;
      for (let n = 2; siblings.some((s) => s.id === id); n++) id = `${base}-${n}`;
    }
    onSave({ ...values, id });
  };

  return (
    <Modal title={initial ? `Edit ${initial.client}` : 'Add project'} onClose={onClose} onSubmit={submit} submitLabel={initial ? 'Save' : 'Add'}>
      {error && <p className="text-xs text-rose-400 font-semibold">{error}</p>}
      <div className="grid sm:grid-cols-2 gap-4">
        <TextField label="Client / project name" required value={values.client} onChange={(v) => set('client', v)} placeholder="Kerala Blasters FC" />
        <TextField label="Project title" value={values.title} onChange={(v) => set('title', v)} placeholder="Home Match Influencer Campaign" />
      </div>
      <TextField label="Type of work" value={values.category} onChange={(v) => set('category', v)} placeholder="Influencer Campaign" hint="Used as image alt text for search engines and screen readers." />
      <ImagesEditor images={values.images || []} onChange={(imgs) => set('images', imgs)} folder={`portfolio-${slugify(values.client) || 'project'}`} />
      <p className="text-[11px] text-slate-500">
        Changes appear on the website after you click <strong>Publish to website</strong>.
      </p>
    </Modal>
  );
}

export default function AdminPortfolioPage() {
  const doc = useAdminDocument('portfolio', defaultPortfolio);
  const [editing, setEditing] = useState(null); // index, -1 = new

  if (doc.loadError) {
    return (
      <div className="max-w-xl p-5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm space-y-3">
        <p className="font-semibold">Could not load the home portfolio: {doc.loadError}</p>
        <button onClick={doc.reload} className="px-3 py-1.5 rounded-lg bg-slate-800 text-white text-xs font-bold">Try again</button>
      </div>
    );
  }
  if (!doc.draft) return <p className="text-sm text-slate-400">Loading…</p>;

  const { projects = [], featured } = doc.draft;
  const update = (patch) => doc.setDraft((prev) => ({ ...prev, ...patch }));

  const save = (values) => {
    const next = [...projects];
    if (editing === -1) next.push(values);
    else next[editing] = values;
    update({ projects: next, featured: featured || values.id });
    setEditing(null);
  };

  const remove = (i) => {
    const p = projects[i];
    if (!window.confirm(`Remove "${p.client}" from the home page? This happens on the website when you publish.`)) return;
    const next = projects.filter((_, j) => j !== i);
    update({ projects: next, featured: p.id === featured ? next[0]?.id || '' : featured });
  };

  const others = projects.filter((p) => p.id !== featured).length;

  return (
    <div className="max-w-4xl">
      <PublishBar
        title="Home Portfolio"
        subtitle="The “From workflow to output” section on the home page"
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
          <span>Nothing has been published from the admin panel yet, so this shows the home page&apos;s current projects. Your first publish saves them to R2 with your changes.</span>
        </div>
      )}

      <p className="text-xs text-slate-400 mb-3">
        The <Star className="inline w-3.5 h-3.5 text-amber-400 fill-amber-400 -mt-0.5" /> featured project gets the big card. The layout fits best with
        <strong className="text-slate-200"> 1 featured + 6 others</strong>
        {others !== 6 && <span className="text-amber-400"> (you have {others} others)</span>}.
      </p>

      <div className="space-y-2">
        {projects.map((p, i) => (
          <div key={p.id} className="flex items-center gap-3 p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700">
            <button
              type="button"
              onClick={() => update({ featured: p.id })}
              title={p.id === featured ? 'Featured project' : 'Make this the featured project'}
              className="p-1.5 rounded-lg hover:bg-slate-800"
            >
              <Star className={`w-5 h-5 ${p.id === featured ? 'text-amber-400 fill-amber-400' : 'text-slate-600'}`} />
            </button>
            <div className="flex -space-x-3 shrink-0">
              {(p.images || []).slice(0, 3).map((img, j) => (
                <img key={j} src={img.url} alt="" className="w-11 h-14 rounded-md object-cover border-2 border-slate-900" />
              ))}
            </div>
            <button type="button" onClick={() => setEditing(i)} className="flex-1 min-w-0 text-left group">
              <p className="text-sm font-bold text-white truncate group-hover:text-brand-400">{p.client}</p>
              <p className="text-[11px] text-slate-500 truncate">
                {p.images?.length || 0} images{p.title ? ` · ${p.title}` : ''}
              </p>
            </button>
            <RowActions
              onUp={i > 0 ? () => update({ projects: move(projects, i, i - 1) }) : null}
              onDown={i < projects.length - 1 ? () => update({ projects: move(projects, i, i + 1) }) : null}
              onEdit={() => setEditing(i)}
              onDelete={() => remove(i)}
            />
          </div>
        ))}
        <button
          type="button"
          onClick={() => setEditing(-1)}
          className="w-full flex items-center justify-center gap-2 p-3 rounded-xl border-2 border-dashed border-slate-700 text-slate-400 hover:text-white hover:border-brand-500 text-sm font-semibold"
        >
          <Plus className="w-4 h-4" /> Add project
        </button>
      </div>

      {editing !== null && (
        <ProjectModal
          initial={editing === -1 ? null : projects[editing]}
          siblings={projects}
          onClose={() => setEditing(null)}
          onSave={save}
        />
      )}
    </div>
  );
}
