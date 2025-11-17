"use client";

import { useRef, useState } from 'react';
import { toPng } from 'html-to-image';
import { clsx } from 'clsx';

const DEFAULT_TEXT = `What Is Social Media Marketing?\n\nSocial Media Marketing (SMM) is more than just posting online?it?s the strategic use of social platforms to reach, engage, and convert your audience through a balanced mix of:\n\n? ?? Entertaining content that captures attention\n? ?? Educational content that provides value\n? ?? Promotional content that drives action\n\nWhy Does Social Media Marketing Matter?\nIt plays a key role in helping businesses:\n\n? Increase brand awareness and visibility\n? Build meaningful customer relationships\n? Drive website traffic and boost conversions\n? Strengthen brand loyalty and long-term advocacy\n\nIn today?s digital landscape, social media marketing allows brands to humanize their voice, build community, and turn engagement into measurable business growth. If you?re not leveraging social media strategically, you?re leaving opportunities on the table. ??`;

const PRESETS = [
  { id: 'linkedin', label: 'LinkedIn 1200?627', w: 1200, h: 627 },
  { id: 'square', label: 'Square 1080?1080', w: 1080, h: 1080 }
] as const;

export default function Page() {
  const [text, setText] = useState<string>(DEFAULT_TEXT);
  const [size, setSize] = useState<typeof PRESETS[number]>(PRESETS[0]);
  const [downloading, setDownloading] = useState<boolean>(false);
  const ref = useRef<HTMLDivElement>(null);

  async function download() {
    if (!ref.current) return;
    setDownloading(true);
    try {
      const dataUrl = await toPng(ref.current, {
        cacheBust: true,
        width: size.w,
        height: size.h,
        style: {
          width: `${size.w}px`,
          height: `${size.h}px`,
        },
      });
      const link = document.createElement('a');
      link.download = `smm-${size.id}.png`;
      link.href = dataUrl;
      link.click();
    } finally {
      setDownloading(false);
    }
  }

  return (
    <main className="max-w-6xl mx-auto p-6 md:p-10">
      <header className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight">LinkedIn Post Graphic Generator</h1>
        <p className="text-slate-600 mt-1">Create a polished image from your SMM post and download as PNG.</p>
      </header>

      <section className="grid md:grid-cols-2 gap-8 items-start">
        <div className="space-y-4">
          <label className="block text-sm font-medium text-slate-700">Post Content</label>
          <textarea
            className="w-full h-[360px] md:h-[520px] resize-vertical rounded-lg border border-slate-200 bg-white p-4 shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-400/50"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />

          <div className="flex flex-wrap gap-3 items-center">
            {PRESETS.map((p) => (
              <button
                key={p.id}
                onClick={() => setSize(p)}
                className={clsx(
                  'px-3 py-1.5 rounded-md border text-sm',
                  p.id === size.id
                    ? 'bg-brand-600 text-white border-brand-600'
                    : 'bg-white text-slate-800 border-slate-200 hover:border-slate-300'
                )}
              >
                {p.label}
              </button>
            ))}
            <button
              onClick={download}
              disabled={downloading}
              className={clsx(
                'ml-auto px-4 py-2 rounded-md text-sm font-medium shadow-sm',
                downloading
                  ? 'bg-slate-300 text-slate-600 cursor-wait'
                  : 'bg-brand-600 text-white hover:bg-brand-700'
              )}
            >
              {downloading ? 'Rendering?' : 'Download PNG'}
            </button>
          </div>
        </div>

        <div className="flex justify-center md:justify-end">
          <div
            ref={ref}
            className="relative rounded-2xl shadow-card overflow-hidden border border-slate-200 bg-gradient-to-br from-slate-50 to-slate-100"
            style={{ width: size.w, height: size.h }}
          >
            {/* Decorative */}
            <div className="absolute inset-0 pointer-events-none" aria-hidden>
              <div className="absolute -top-24 -right-24 w-[360px] h-[360px] rounded-full bg-brand-100 blur-3xl opacity-80" />
              <div className="absolute -bottom-24 -left-24 w-[360px] h-[360px] rounded-full bg-brand-200 blur-3xl opacity-70" />
            </div>

            {/* Content */}
            <div className="relative z-10 h-full p-10 flex flex-col">
              <div className="text-xs uppercase tracking-wide text-brand-700/90 font-semibold">Social Media Marketing</div>
              <h2 className="mt-2 text-3xl md:text-4xl font-extrabold leading-tight text-slate-900">What Is Social Media Marketing?</h2>

              <div className="mt-6 grid grid-cols-12 gap-6">
                <div className="col-span-12 md:col-span-7">
                  <p className="whitespace-pre-wrap text-[18px] leading-relaxed text-slate-800">{text}</p>
                </div>
                <div className="col-span-12 md:col-span-5">
                  <div className="rounded-xl bg-white/80 backdrop-blur border border-slate-200 p-5 space-y-3">
                    <div className="text-sm font-semibold text-slate-900">Why it matters</div>
                    <ul className="text-slate-700 text-sm space-y-2 list-none">
                      <li>? Increase brand awareness</li>
                      <li>? Build customer relationships</li>
                      <li>? Drive traffic & conversions</li>
                      <li>? Strengthen loyalty & advocacy</li>
                    </ul>
                  </div>

                  <div className="mt-4 rounded-xl bg-brand-600 text-white p-5">
                    <div className="text-sm font-semibold">Tip</div>
                    <div className="text-sm opacity-95">Balance entertainment, education, and promotion for sustainable growth.</div>
                  </div>
                </div>
              </div>

              <div className="mt-auto pt-6 flex items-center justify-between text-sm text-slate-600">
                <div>Designed for LinkedIn ? {size.label}</div>
                <div className="font-semibold text-brand-700">@YourBrand</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="mt-10 text-xs text-slate-500">No data leaves your browser. Export is generated client-side.</footer>
    </main>
  );
}
