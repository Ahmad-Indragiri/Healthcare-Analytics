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
  return (
    <main className="max-w-4xl mx-auto py-10 px-6 font-sans">

      {/* Hero */}
      <div className="grid grid-cols-2 border border-gray-100 rounded-xl overflow-hidden mb-px">
        <div className="p-9 border-r border-gray-100">
          <p className="text-[10px] tracking-[.22em] uppercase text-white font-medium mb-5">
            Case Study — 2024
          </p>
          <h1 className="font-serif text-[28px] font-normal leading-snug tracking-tight text-white mb-4">
            Healthcare Analytics<br />& <span className="italic text-white">Survival Prediction</span>
          </h1>
          <p className="text-[13px] leading-relaxed text-white mb-6">
            Bridging the gap between raw clinical data and actionable treatment decisions —
            using machine learning to estimate patient survival probability across demographic,
            genetic, and staging variables.
          </p>
          <div className="flex flex-wrap gap-1.5">
            {['Python', 'Machine Learning', 'Clinical Data', 'Survival Analysis'].map((t) => (
              <span key={t} className="text-[10px] tracking-wider uppercase font-medium border border-gray-200 rounded-full px-2.5 py-0.5 text-white">
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="p-9 bg-gray-50 flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-2">
            {stats.map((s) => (
              <div key={s.label} className="bg-white border border-gray-600 rounded-lg p-4">
                <div className="font-serif text-[40px] font-semibold leading-none text-black mb-1">{s.num}</div>
                <div className="text-[11px] text-gray-700 leading-snug">{s.label}</div>
              </div>
            ))}
          </div>
          <div className="bg-white border border-gray-600 rounded-lg p-4 flex-1">
            <p className="text-[11px] text-black mb-3">Stage distribution in dataset</p>
            <div className="flex flex-col gap-1.5">
              {stageData.map(({ stage, pct }) => (
                <div key={stage} className="flex items-center gap-2">
                  <span className="text-[10px] text-black w-3 text-right">{stage}</span>
                  <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-black rounded-full" style={{ width: `${pct}%` }} />
                  </div>
                  <span className="text-[10px] text-black w-7">{pct}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="grid grid-cols-2 border border-gray-100 border-t-0 rounded-b-xl overflow-hidden">
        <div className="p-8 border-r border-gray-100">
          <p className="text-[10px] tracking-[.2em] uppercase text-white font-medium border-b border-gray-100 pb-3 mb-5">
            Business problem
          </p>
          <p className="text-[13.5px] leading-[1.8] text-white mb-4">
            Healthcare providers face significant challenges in optimizing cancer treatment plans.
            The complexity of demographic, clinical, and genetic variables often leads to suboptimal
            treatment allocation.
          </p>
          <p className="text-[13.5px] leading-[1.8] text-white">
            This project bridges that gap by using predictive modeling to estimate patient survival
            probability — enabling more personalized and efficient clinical strategies at scale.
          </p>

          <p className="text-[10px] tracking-[.2em] uppercase text-white font-medium border-b border-gray-100 pb-3 mb-4 mt-7">
            Analytical visualizations
          </p>
          <div className="grid grid-cols-2 gap-px bg-gray-100 rounded-lg overflow-hidden">
            {figures.map((f) => (
              <div key={f.fig} className="bg-gray-50 p-3">
                <div className="relative aspect-video bg-gray-100 rounded-md overflow-hidden mb-2">
                  <Image src={f.src} alt={f.alt} fill className="object-cover" />
                </div>
                <p className="text-[10px] font-medium uppercase tracking-wider text-black">{f.fig}</p>
                <p className="text-[11.5px] text-black mt-0.5 leading-snug">{f.cap}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="p-8">
          <p className="text-[10px] tracking-[.2em] uppercase text-white font-medium border-b border-gray-100 pb-3 mb-4">
            Key findings
          </p>
          <div className="flex flex-col gap-px bg-gray-100 rounded-lg overflow-hidden">
            {findings.map((f) => (
              <div key={f.num} className="bg-white p-3.5 grid grid-cols-[28px_1fr] gap-3">
                <span className="font-serif text-[15px] font-semibold text-gray-300 pt-px">{f.num}</span>
                <div>
                  <p className="text-[12px] font-medium text-black mb-1 tracking-wide">{f.title}</p>
                  <p className="text-[12px] text-gray-500 leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="text-[10px] tracking-[.2em] uppercase text-white font-medium border-b border-gray-100 pb-3 mb-4 mt-7">
            Tools & methodology
          </p>
          <div className="grid grid-cols-2 gap-1.5">
            {tools.map((t) => (
              <div key={t.title} className="bg-gray-50 border border-gray-100 rounded-lg p-3">
                <p className="text-[11px] font-medium text-black mb-1">{t.title}</p>
                <p className="text-[11px] text-gray-500 leading-relaxed">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between px-6 py-4 border border-gray-100 border-t-0 rounded-b-xl">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center text-[11px] font-medium text-gray-500">
            AI
          </div>
          <div>
            <p className="text-[13px] font-medium text-gray-50">Ahmad Indragiri</p>
            <p className="text-[11px] text-gray-500">Data Science — Healthcare Analytics</p>
          </div>
        </div>
        <a
          href="https://github.com/Ahmad-Indragiri/Healthcare-Analytics"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-gray-900 text-white text-[12px] font-medium px-4 py-2 rounded-full hover:bg-gray-700 transition-colors"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.741 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
          </svg>
          View on GitHub
        </a>
      </div>

    </main>
  );
}