import { useCallback, useEffect, useState } from 'react';
import { fetchContent, saveContent } from '../../lib/cms';
import { invalidateCmsContent } from '../../lib/useCmsContent';
import { useAdminAuth } from '../../context/AdminAuthContext';

const clone = (v) => JSON.parse(JSON.stringify(v));

/**
 * Loads a published content document for editing (or the built-in content if
 * nothing has been published yet), tracks unsaved edits, and publishes to R2.
 */
export function useAdminDocument(key, fallback) {
  const { handleAuthError } = useAdminAuth();
  const [published, setPublished] = useState(null);
  const [draft, setDraft] = useState(null);
  const [isBuiltIn, setIsBuiltIn] = useState(false);
  const [loadError, setLoadError] = useState('');
  const [saving, setSaving] = useState(false);
  const [savedAt, setSavedAt] = useState('');
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoadError('');
    try {
      const remote = await fetchContent(key, { fresh: true });
      const doc = remote ?? clone(fallback);
      setIsBuiltIn(!remote);
      setPublished(doc);
      setDraft(clone(doc));
    } catch (err) {
      setLoadError(err.message || 'Could not load content');
    }
  }, [key, fallback]);

  useEffect(() => {
    load();
  }, [load]);

  const dirty = draft !== null && published !== null && JSON.stringify(draft) !== JSON.stringify(published);

  const publish = async () => {
    setSaving(true);
    setError('');
    try {
      await saveContent(key, draft);
      setPublished(clone(draft));
      setIsBuiltIn(false);
      setSavedAt(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
      invalidateCmsContent(key);
    } catch (err) {
      if (!handleAuthError(err)) setError(err.message || 'Could not publish');
    } finally {
      setSaving(false);
    }
  };

  const discard = () => {
    if (window.confirm('Discard all unpublished changes?')) setDraft(clone(published));
  };

  return { draft, setDraft, dirty, saving, savedAt, error, publish, discard, loadError, reload: load, isBuiltIn };
}
