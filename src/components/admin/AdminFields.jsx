import React, { useEffect, useRef, useState } from 'react';
import { Upload, X, Loader2, Film, ImageIcon, ArrowUp, ArrowDown, Pencil, Trash2 } from 'lucide-react';
import { uploadFile } from '../../lib/cms';
import { useAdminAuth } from '../../context/AdminAuthContext';

export const slugify = (s) =>
  String(s || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);

export const isVideoUrl = (url) => /\.(mp4|webm|mov)(\?|$)/i.test(url || '');

const inputCls =
  'w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-brand-500';

export function TextField({ label, value, onChange, placeholder, multiline = false, required = false, hint }) {
  const Tag = multiline ? 'textarea' : 'input';
  return (
    <label className="block">
      <span className="block text-xs font-semibold text-slate-300 mb-1">
        {label} {required && <span className="text-brand-400">*</span>}
      </span>
      <Tag
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        rows={multiline ? 3 : undefined}
        className={inputCls}
      />
      {hint && <span className="block text-[11px] text-slate-500 mt-1">{hint}</span>}
    </label>
  );
}

/** Uploads files to R2 and reports errors / expired sessions in one place. */
export function useUploader(folder) {
  const { handleAuthError } = useAdminAuth();
  const [busy, setBusy] = useState(0);
  const [error, setError] = useState('');

  const upload = async (file) => {
    setError('');
    setBusy((n) => n + 1);
    try {
      return await uploadFile(file, folder);
    } catch (err) {
      if (!handleAuthError(err)) setError(`${file.name}: ${err.message}`);
      return null;
    } finally {
      setBusy((n) => n - 1);
    }
  };

  return { upload, uploading: busy > 0, error, setError };
}

/** A single image or video: preview, upload button, or paste a URL. */
export function MediaField({ label, value, onChange, accept = 'image/*', folder = 'misc', hint }) {
  const inputRef = useRef(null);
  const { upload, uploading, error } = useUploader(folder);
  const video = accept.startsWith('video') || isVideoUrl(value);

  const onFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const url = await upload(file);
    if (url) onChange(url);
  };

  return (
    <div>
      <span className="block text-xs font-semibold text-slate-300 mb-1">{label}</span>
      <div className="flex gap-3 items-start">
        <div className="w-28 h-20 rounded-lg bg-slate-950 border border-slate-700 overflow-hidden shrink-0 flex items-center justify-center">
          {value ? (
            video ? (
              <video src={value} muted playsInline className="w-full h-full object-cover" />
            ) : (
              <img src={value} alt="" className="w-full h-full object-cover" />
            )
          ) : video ? (
            <Film className="w-6 h-6 text-slate-600" />
          ) : (
            <ImageIcon className="w-6 h-6 text-slate-600" />
          )}
        </div>
        <div className="flex-1 min-w-0 space-y-2">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              disabled={uploading}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-600 hover:bg-brand-500 disabled:opacity-60 text-white text-xs font-bold"
            >
              {uploading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
              {uploading ? 'Uploading…' : 'Upload'}
            </button>
            {value && (
              <button
                type="button"
                onClick={() => onChange('')}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
              >
                <X className="w-3.5 h-3.5" /> Remove
              </button>
            )}
          </div>
          <input
            value={value ?? ''}
            onChange={(e) => onChange(e.target.value)}
            placeholder="…or paste a URL"
            className={`${inputCls} text-xs py-1.5`}
          />
          {hint && <span className="block text-[11px] text-slate-500">{hint}</span>}
          {error && <span className="block text-[11px] text-rose-400">{error}</span>}
        </div>
      </div>
      <input ref={inputRef} type="file" accept={accept} className="hidden" onChange={onFile} />
    </div>
  );
}

/** Centered modal with a form; closes on Escape. */
export function Modal({ title, onClose, onSubmit, submitLabel = 'Done', children }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-start sm:items-center justify-center p-4 overflow-y-auto">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit();
        }}
        className="w-full max-w-2xl bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl my-8"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800">
          <h3 className="text-base font-bold text-white">{title}</h3>
          <button type="button" onClick={onClose} className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800">
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-5 space-y-4 max-h-[70vh] overflow-y-auto">{children}</div>
        <div className="flex justify-end gap-2 px-5 py-4 border-t border-slate-800">
          <button type="button" onClick={onClose} className="px-4 py-2 rounded-lg text-sm font-semibold text-slate-300 hover:bg-slate-800">
            Cancel
          </button>
          <button type="submit" className="px-4 py-2 rounded-lg text-sm font-bold text-white bg-brand-600 hover:bg-brand-500">
            {submitLabel}
          </button>
        </div>
      </form>
    </div>
  );
}

/** Small icon buttons for moving / editing / deleting a list row. */
export function RowActions({ onUp, onDown, onEdit, onDelete }) {
  const btn = 'p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 disabled:opacity-30 disabled:hover:bg-transparent';
  return (
    <div className="flex items-center gap-0.5 shrink-0">
      <button type="button" className={btn} onClick={onUp} disabled={!onUp} title="Move up">
        <ArrowUp className="w-4 h-4" />
      </button>
      <button type="button" className={btn} onClick={onDown} disabled={!onDown} title="Move down">
        <ArrowDown className="w-4 h-4" />
      </button>
      {onEdit && (
        <button type="button" className={btn} onClick={onEdit} title="Edit">
          <Pencil className="w-4 h-4" />
        </button>
      )}
      {onDelete && (
        <button type="button" className={`${btn} hover:text-rose-400`} onClick={onDelete} title="Delete">
          <Trash2 className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}

export const move = (arr, from, to) => {
  const next = [...arr];
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
};

/** Sticky "publish" bar: shows unsaved state, saves, and warns before leaving with unsaved edits. */
export function PublishBar({ title, subtitle, dirty, saving, savedAt, error, onPublish, onDiscard }) {
  useEffect(() => {
    if (!dirty) return undefined;
    const warn = (e) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  return (
    <div className="sticky top-0 z-30 -mx-4 sm:-mx-6 lg:-mx-8 -mt-4 sm:-mt-6 lg:-mt-8 mb-6 px-4 sm:px-6 lg:px-8 py-4 bg-slate-950/95 backdrop-blur border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 className="text-xl font-black text-white">{title}</h1>
        <p className="text-xs text-slate-400">{subtitle}</p>
      </div>
      <div className="flex items-center gap-3">
        {error ? (
          <span className="text-xs text-rose-400 max-w-xs">{error}</span>
        ) : dirty ? (
          <span className="text-xs text-amber-400 font-semibold">Unpublished changes</span>
        ) : savedAt ? (
          <span className="text-xs text-emerald-400">Published {savedAt}</span>
        ) : null}
        {dirty && (
          <button type="button" onClick={onDiscard} disabled={saving} className="px-3 py-2 rounded-lg text-xs font-semibold text-slate-300 hover:bg-slate-800">
            Discard
          </button>
        )}
        <button
          type="button"
          onClick={onPublish}
          disabled={!dirty || saving}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold text-white bg-brand-600 hover:bg-brand-500 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {saving && <Loader2 className="w-4 h-4 animate-spin" />}
          {saving ? 'Publishing…' : 'Publish to website'}
        </button>
      </div>
    </div>
  );
}
