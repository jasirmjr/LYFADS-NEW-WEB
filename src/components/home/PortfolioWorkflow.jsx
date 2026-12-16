import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { defaultPortfolio } from '../../data/portfolioData';
import { useCmsContent } from '../../lib/useCmsContent';

// Projects, images and the featured project are managed from Admin → Home Portfolio.
// Built-in fallback: src/data/portfolioData.js

const SLIDE_MS = 3400;

function ProjectTile({ project, index, featured }) {
  const images = (project.images || []).filter((img) => img?.url);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const delay = SLIDE_MS + index * 520; // staggered so tiles don't flip together

  useEffect(() => {
    if (paused || images.length < 2) return undefined;
    const t = setTimeout(() => setActive((a) => (a + 1) % images.length), delay);
    return () => clearTimeout(t);
  }, [active, paused, images.length, delay]);

  return (
    <article
      className={`group relative overflow-hidden rounded-2xl sm:rounded-3xl bg-slate-900 ${
        featured ? 'col-span-2 row-span-2 ring-2 ring-brand-600 ring-offset-2 ring-offset-slate-50' : ''
      }`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Auto-changing images */}
      {images.map((img, i) => (
        <img
          key={`${img.url}-${i}`}
          src={img.url}
          alt={`${project.client} – ${img.caption || `image ${i + 1}`}`}
          loading={i === 0 ? 'eager' : 'lazy'}
          className={`absolute inset-0 w-full h-full object-cover object-top transition-all duration-[1000ms] ease-out group-hover:scale-[1.03] ${
            i === active ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}

      {/* Light shade so the progress bars stay visible */}
      <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />

      <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
        {/* Progress segments, clickable */}
        <div className="flex gap-1">
          {images.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Show image ${i + 1} of ${project.client}`}
              onClick={() => setActive(i)}
              className="relative h-[3px] flex-1 rounded-full bg-white/25 overflow-hidden"
            >
              <span
                className={`absolute inset-0 bg-white rounded-full origin-left ${
                  i < active ? 'scale-x-100' : i === active ? '' : 'scale-x-0'
                } ${i === active && paused ? 'scale-x-100' : ''}`}
                style={
                  i === active && !paused ? { animation: `pwBar ${delay}ms linear forwards` } : undefined
                }
              />
            </button>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function PortfolioWorkflow() {
  const { data } = useCmsContent('portfolio', defaultPortfolio);
  const all = (data?.projects || []).filter((p) => p.images?.some((img) => img?.url));
  // The featured project always goes first so it takes the big 2x2 slot.
  const projects = [...all.filter((p) => p.id === data?.featured), ...all.filter((p) => p.id !== data?.featured)];

  if (data && projects.length === 0) return null;

  return (
    <section className="w-full py-10 sm:py-12 bg-slate-50 text-slate-900 border-b border-slate-200/90">
      <style>{`
        @keyframes pwBar { from { transform: scaleX(0); } to { transform: scaleX(1); } }
      `}</style>

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-5">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600">Our Work</p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-black tracking-tight text-slate-950 font-heading">
              From workflow to output.
            </h2>
            <p className="mt-1.5 text-slate-600 text-sm">
              Every project, step by step, from first sketch and strategy to the final result.
            </p>
          </div>
          <Link
            to="/work"
            className="inline-flex items-center gap-2 text-sm font-bold text-slate-950 hover:text-brand-600 transition-colors shrink-0"
          >
            View all work <ArrowUpRight size={16} />
          </Link>
        </div>

        {/* Featured project is a 2x2 card; the rest are equal cards beside it
            (6 others fill a neat 3x2 block on desktop, 2 per row on mobile). */}
        <div className="grid grid-cols-2 lg:grid-cols-5 grid-flow-dense auto-rows-[190px] sm:auto-rows-[240px] lg:auto-rows-[230px] gap-2.5 sm:gap-3">
          {data
            ? projects.map((p, i) => (
                <ProjectTile key={p.id} project={p} index={i} featured={p.id === data.featured} />
              ))
            : Array.from({ length: 7 }, (_, i) => (
                <div
                  key={i}
                  className={`rounded-2xl sm:rounded-3xl bg-slate-200 animate-pulse ${i === 0 ? 'col-span-2 row-span-2' : ''}`}
                />
              ))}
        </div>
      </div>
    </section>
  );
}
