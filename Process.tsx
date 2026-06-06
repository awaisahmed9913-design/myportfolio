const projects = [
  {
    num: "01",
    cat: "AI Dashboard · Training",
    title: "Training Performance Intelligence System",
    desc: "AI-powered dashboard tracking staff completion, skill gaps, and training cost efficiency across 500 branches. Real-time alerts via Claude AI with automated weekly reports for leadership.",
    tags: ["Claude AI", "Lean Six Sigma", "Training Analytics", "Dashboard"],
    metrics: [{ n: "+31%", l: "Completion" }, { n: "−38%", l: "Costs" }],
    color: "from-blue-500/10",
  },
  {
    num: "02",
    cat: "AI Integration · Finance",
    title: "Multi-Branch Budget Intelligence Dashboard",
    desc: "AI budget system with real-time cost tracking, AI-driven forecasting, and automated cost reduction identification across 500 branches. First-ever full branch-level financial visibility for executives.",
    tags: ["Claude AI", "Budget Forecasting", "DMAIC", "Executive Reporting"],
    metrics: [{ n: "96%", l: "Accuracy" }, { n: "−24%", l: "Costs" }],
    color: "from-emerald-500/10",
  },
  {
    num: "03",
    cat: "AI Chatbot · Internal Ops",
    title: "Enterprise SOP Assistant & Knowledge System",
    desc: "Redesigned 10+ SOPs then deployed an internal Claude AI assistant answering staff queries instantly — no supervisor calls needed. Resolution time: 4 hours → 30 seconds.",
    tags: ["Claude AI", "n8n", "SOP Design", "Chatbot"],
    metrics: [{ n: "−52%", l: "Escalations" }, { n: "−40%", l: "Onboarding" }],
    color: "from-purple-500/10",
  },
  {
    num: "04",
    cat: "Workflow Automation · Six Sigma",
    title: "Failure Prevention & Intelligent Routing",
    desc: "Six Sigma root cause analysis — fishbone & 5-why — to diagnose recurring failures. Claude + Zapier automation detects signals early, triggers alerts, auto-routes to the right team.",
    tags: ["Claude AI", "Zapier", "Root Cause Analysis", "Six Sigma"],
    metrics: [{ n: "−89%", l: "Failures" }, { n: "−70%", l: "Response time" }],
    color: "from-orange-500/10",
  },
  {
    num: "05",
    cat: "End-to-End · Transformation",
    title: "Full DMAIC + AI Operations Overhaul",
    desc: "Complete Lean Six Sigma DMAIC transformation across 500-branch multi-department workflows. Eliminated waste, standardized all sites, built Make + Claude automation on the clean foundation.",
    tags: ["Claude AI", "Make", "DMAIC", "Multi-site Rollout"],
    metrics: [{ n: "−65%", l: "Manual effort" }, { n: "−78%", l: "Error rate" }],
    color: "from-red-500/10",
  },
];

export default function Work() {
  return (
    <section id="work" className="p-12 border-b border-white/6">
      {/* Header */}
      <div className="flex items-end justify-between mb-12">
        <div>
          <div className="text-[11px] text-white/30 uppercase tracking-widest mb-4">03 — Case Studies</div>
          <h2 className="text-[48px] leading-[1.05] tracking-tight text-white" style={{fontFamily:"'Playfair Display',serif"}}>
            Real work.<br /><em className="text-white/30">Real results.</em>
          </h2>
        </div>
        <p className="text-[14px] text-white/40 max-w-xs leading-relaxed font-light text-right">
          All delivered inside a 500-branch enterprise healthcare network.
        </p>
      </div>

      {/* Project cards grid */}
      <div className="grid grid-cols-2 gap-4">
        {projects.map((p, i) => (
          <div
            key={p.num}
            className={`bg-white/3 border border-white/6 rounded-2xl p-7 hover:bg-white/5 transition-colors group cursor-default ${i === 4 ? "col-span-2" : ""}`}
          >
            <div className="flex items-start justify-between mb-5">
              <div>
                <div className="text-[11px] text-white/30 uppercase tracking-wider mb-2">{p.cat}</div>
                <h3 className="text-[18px] text-white leading-tight tracking-tight" style={{fontFamily:"'Playfair Display',serif"}}>{p.title}</h3>
              </div>
              <div className="text-[36px] font-light text-white/8 leading-none" style={{fontFamily:"'Playfair Display',serif"}}>{p.num}</div>
            </div>
            <p className="text-[13px] text-white/40 leading-relaxed font-light mb-5">{p.desc}</p>
            <div className="flex items-end justify-between">
              <div className="flex flex-wrap gap-1.5">
                {p.tags.map((t) => (
                  <span key={t} className="text-[11px] text-white/30 px-2.5 py-1 rounded-full border border-white/8">{t}</span>
                ))}
              </div>
              <div className="flex gap-4 shrink-0 ml-4">
                {p.metrics.map((m) => (
                  <div key={m.l} className="text-right">
                    <div className="text-[22px] text-white font-medium leading-none" style={{fontFamily:"'Playfair Display',serif"}}>{m.n}</div>
                    <div className="text-[10px] text-white/30 uppercase tracking-wider mt-1">{m.l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
