import { useEffect, useState } from 'react';
import { fetchContent, isCmsConfigured } from './cms';

// One fetch per content key per page load, shared by every component that asks for it.
const cache = new Map();

function load(key) {
  if (!cache.has(key)) {
    cache.set(
      key,
      fetchContent(key).catch((err) => {
        console.warn(`Could not load "${key}" from the CMS, using built-in content.`, err);
        return null;
      })
    );
  }
  return cache.get(key);
}

export function invalidateCmsContent(key) {
  cache.delete(key);
}

/**
 * Published CMS content for `key`, falling back to the built-in `fallback`
 * when the CMS isn't configured, is unreachable, or nothing is published yet.
 * `data` is null while loading (only when the CMS is configured), so callers
 * don't flash the old built-in content before the published version arrives.
 */
export function useCmsContent(key, fallback) {
  const configured = isCmsConfigured();
  const [data, setData] = useState(configured ? null : fallback);

  useEffect(() => {
    if (!configured) return undefined;
    let alive = true;
    load(key).then((remote) => {
      if (alive) setData(remote ?? fallback);
    });
    return () => {
      alive = false;
    };
  }, [key, configured, fallback]);

  return { data, loading: data === null };
}
