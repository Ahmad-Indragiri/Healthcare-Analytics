"use client";
import { useEffect, useState } from 'react';
import Image from 'next/image';

const stats = [
  { num: '94%', label: 'Model accuracy on test split' },
  { num: '7+', label: 'Clinical features analyzed' },
];

const stageData = [
  { stage: 'I', pct: 82 },
  { stage: 'II', pct: 65 },
  { stage: 'III', pct: 44 },
  { stage: 'IV', pct: 18 },
];

const findings = [
  {
    num: '01',
    title: 'Stage-mortality correlation',
    desc: 'Stage IV patients show a significantly lower survival probability — the steepest decline occurs between Stage II and III.',
  },
  {
    num: '02',
    title: 'Critical tumor threshold',
    desc: 'Tumor size correlates directly with survival status. A critical intervention window exists below the median threshold.',
  },
  {
    num: '03',
    title: 'Screening recommendation',
    desc: 'Regions with high late-stage diagnosis frequency should be prioritized for proactive early screening programs.',
  },
  {
    num: '04',
    title: 'Model generalizability',
    desc: 'Cross-validated performance remains stable across demographic subgroups, suggesting robust real-world applicability.',
  },
];

const tools = [
  { title: 'Modeling', desc: 'Random Forest, Logistic Regression, XGBoost' },
  { title: 'Evaluation', desc: 'ROC-AUC, F1-score, 5-fold cross-validation' },
  { title: 'Libraries', desc: 'scikit-learn, pandas, matplotlib, seaborn' },
  { title: 'Data', desc: 'SEER-derived oncology dataset, n = 891' },
];

const figures = [
  { src: '/survival_by_stage.png', alt: 'Survival by Stage', fig: 'Figure 01', cap: 'Survival rate across cancer stages' },
  { src: '/tumor_size_analysis.png', alt: 'Tumor Size Analysis', fig: 'Figure 02', cap: 'Tumor size vs. survival outcome' },
];

export default function HealthcareProject() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    const timeout = window.setTimeout(() => setIsMounted(true), 20);
    return () => window.clearTimeout(timeout);
  }, []);

  return (
    <main className={`max-w-6xl mx-auto py-10 px-4 sm:px-6 font-sans text-slate-900 transition-opacity duration-700 ease-out ${isMounted ? 'opacity-100' : 'opacity-0'}`}>

      <header className="sticky top-0 z-30 mb-8 rounded-[28px] border border-slate-200 bg-white/90 backdrop-blur-xl py-4 px-4 shadow-sm shadow-slate-700/5 transition-all duration-300 sm:px-6">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-3xl bg-slate-950 text-sm font-semibold uppercase tracking-[0.18em] text-white">
              HA
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900">Healthcare Analytics</p>
              <p className="text-xs text-slate-500">Survival prediction portfolio</p>
            </div>
          </div>
          <nav className="hidden items-center gap-6 text-sm text-slate-700 md:flex">
            {['Overview', 'Findings', 'Visualizations', 'GitHub'].map((item) => (
              <a
                key={item}
                href={item === 'GitHub' ? 'https://github.com/Ahmad-Indragiri/Healthcare-Analytics' : `#${item.toLowerCase()}`}
                target={item === 'GitHub' ? '_blank' : undefined}
                rel={item === 'GitHub' ? 'noopener noreferrer' : undefined}
                className="transition-colors duration-200 hover:text-slate-950"
              >
                {item}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <section className="grid gap-6 lg:grid-cols-[1.35fr_0.95fr] mb-10">
          <div className="rounded-4xl bg-slate-950 text-white p-8 md:p-10 shadow-2xl ring-1 ring-slate-900/10 transition-transform duration-500 ease-out hover:-translate-y-1">
          <p className="text-[10px] tracking-[0.22em] uppercase text-slate-400 font-medium mb-5">
            Case Study — 2024
          </p>
          <h1 className="font-serif text-4xl md:text-5xl font-semibold leading-tight tracking-tight text-white mb-5">
            Healthcare Analytics<br />& <span className="italic text-sky-300">Survival Prediction</span>
          </h1>
          <p className="max-w-xl text-base leading-8 text-slate-300 mb-8">
            Turning clinical and demographic data into actionable insight for oncology teams.
            This project applies machine learning to identify survival risk patterns and support
            personalized treatment decisions.
          </p>
          <div className="flex flex-wrap gap-2">
            {['Python', 'Machine Learning', 'Clinical Data', 'Survival Analysis'].map((t) => (
              <span key={t} className="text-[10px] tracking-wider uppercase font-medium border border-slate-700 rounded-full px-3 py-1 text-slate-200">
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="grid gap-4">
          <div className="rounded-[28px] bg-white p-6 shadow-sm border border-slate-200 transition-transform duration-500 ease-out hover:-translate-y-1 hover:shadow-lg">
            <div className="grid gap-3 sm:grid-cols-2">
              {stats.map((s) => (
                <div key={s.label} className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                  <div className="font-serif text-[36px] font-semibold text-slate-950 mb-2">{s.num}</div>
                  <p className="text-[11px] text-slate-500 leading-snug">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[28px] bg-white p-6 shadow-sm border border-slate-200 transition-transform duration-500 ease-out hover:-translate-y-1 hover:shadow-lg">
            <p className="text-[11px] uppercase tracking-[0.2em] text-slate-500 font-semibold mb-4">Stage distribution</p>
            <div className="space-y-4">
              {stageData.map(({ stage, pct }) => (
                <div key={stage} className="space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-medium text-slate-700">
                    <span>{stage}</span>
                    <span>{pct}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div className="h-full rounded-full bg-sky-500" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.4fr_0.95fr]">
        <div className="space-y-6">
          <div className="rounded-4xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm transition-transform duration-500 ease-out hover:-translate-y-1 hover:shadow-lg">
            <p className="text-[10px] tracking-[0.2em] uppercase text-sky-500 font-semibold mb-4">Business problem</p>
            <h2 className="text-2xl font-semibold text-slate-900 mb-4">Improving treatment decisions with data-driven predictions</h2>
            <p className="text-base leading-8 text-slate-600 mb-4">
              Healthcare providers face significant challenges in optimizing cancer treatment plans.
              The complexity of demographic, clinical, and genetic variables often leads to suboptimal
              treatment allocation.
            </p>
            <p className="text-base leading-8 text-slate-600">
              This project bridges that gap by using predictive modeling to estimate patient survival
              probability — enabling more personalized and efficient clinical strategies at scale.
            </p>
          </div>
          <div className="rounded-4xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm transition-transform duration-500 ease-out hover:-translate-y-1 hover:shadow-lg">
            <p className="text-[10px] tracking-[0.2em] uppercase text-sky-500 font-semibold mb-4">Analytical visualizations</p>
            <div className="grid gap-4 sm:grid-cols-2">
              {figures.map((f) => (
                <div key={f.fig} className="rounded-3xl bg-slate-50 overflow-hidden border border-slate-200">
                  <div className="relative aspect-16/10 bg-slate-200">
                    <Image src={f.src} alt={f.alt} fill className="object-cover" />
                  </div>
                  <div className="p-4">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-semibold">{f.fig}</p>
                    <p className="text-sm text-slate-700 mt-2">{f.cap}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-4xl bg-slate-950 p-6 md:p-8 text-white shadow-sm transition-transform duration-500 ease-out hover:-translate-y-1 hover:shadow-lg">
            <p className="text-[10px] tracking-[0.2em] uppercase text-slate-400 font-semibold mb-4">Key findings</p>
            <div className="space-y-4">
              {findings.map((f) => (
                <div key={f.num} className="rounded-3xl border border-slate-800 bg-slate-900 p-4">
                  <div className="flex items-start gap-4">
                    <span className="font-serif text-[18px] font-semibold text-sky-300">{f.num}</span>
                    <div>
                      <p className="text-sm font-semibold text-white">{f.title}</p>
                      <p className="text-sm leading-7 text-slate-300 mt-2">{f.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {tools.map((t) => (
              <div key={t.title} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition-transform duration-500 ease-out hover:-translate-y-1 hover:shadow-lg">
                <p className="text-sm font-semibold text-slate-900 mb-2">{t.title}</p>
                <p className="text-sm text-slate-600 leading-relaxed">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="mt-10 rounded-4xl border border-slate-200 bg-white px-5 py-6 shadow-sm flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-3xl bg-slate-100 text-[11px] font-semibold text-slate-700">
            AI
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-900">Ahmad Indragiri</p>
            <p className="text-sm text-slate-500">Data Science — Healthcare Analytics</p>
          </div>
        </div>
        <a
          href="https://github.com/Ahmad-Indragiri/Healthcare-Analytics"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.741 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
          </svg>
          View on GitHub
        </a>
      </footer>
    </main>
  );
}