const steps = [
  { n: "01", title: "Discover & Map", desc: "Document every step, handoff, and decision point. Identify where time and money are being lost before touching any tool." },
  { n: "02", title: "Analyze & Eliminate", desc: "DMAIC root cause analysis. Fishbone diagrams and 5-why methodology. Eliminate non-value steps — fix the problem, not the symptom." },
  { n: "03", title: "Design & Validate", desc: "Redesign the optimized workflow. Define SOPs, KPIs, and control plans. Validate with stakeholders before automation begins." },
  { n: "04", title: "Build & Deploy AI", desc: "AI automation on top of the clean process. Claude, Make, n8n, or Zapier. Full testing, documentation, and team handover." },
  { n: "05", title: "Measure & Optimize", desc: "Track KPIs post-deployment. Six Sigma control phase measurements. Iterate using data — never guesswork." },
];

const tools = [
  { icon: "🧠", name: "Claude AI", type: "Anthropic" },
  { icon: "⚡", name: "OpenAI", type: "GPT-4o" },
  { icon: "🔗", name: "Make", type: "Automation" },
  { icon: "🌿", name: "n8n", type: "Self-hosted" },
  { icon: "⚙️", name: "Zapier", type: "Integration" },
  { icon: "📊", name: "Dashboards", type: "Analytics" },
  { icon: "🎯", name: "Six Sigma", type: "Black Belt" },
  { icon: "📋", name: "DMAIC", type: "Methodology" },
];

export default function Process() {
  return (
    <section id="process" className="p-12 border-b border-white/6">
      <div className="grid grid-cols-2 gap-12">
        {/* Process */}
        <div>
          <div className="text-[11px] text-white/30 uppercase tracking-widest mb-4">04 — Framework</div>
          <h2 className="text-[48px] leading-[1.05] tracking-tight text-white mb-10" style={{fontFamily:"'Playfair Display',serif"}}>
            Process<br /><em className="text-white/30">first. Always.</em>
          </h2>
          <div className="flex flex-col">
            {steps.map((s) => (
              <div key={s.n} className="grid grid-cols-[28px_1fr] gap-4 py-5 border-t border-white/6 last:border-b last:border-white/6">
                <div className="text-[11px] text-white/25 font-medium pt-0.5">{s.n}</div>
                <div>
                  <div className="text-[14px] text-white font-medium mb-1.5">{s.title}</div>
                  <div className="text-[13px] text-white/40 leading-relaxed font-light">{s.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tools + results */}
        <div className="flex flex-col gap-8">
          {/* Tools grid */}
          <div>
            <div className="text-[11px] text-white/30 uppercase tracking-widest mb-5">Tech stack</div>
            <div className="grid grid-cols-4 gap-2">
              {tools.map((t) => (
                <div key={t.name} className="bg-white/3 border border-white/6 rounded-xl p-4 text-center hover:bg-white/6 transition-colors">
                  <div className="text-2xl mb-2">{t.icon}</div>
                  <div className="text-[12px] text-white font-medium">{t.name}</div>
                  <div className="text-[10px] text-white/30 mt-0.5">{t.type}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Results grid */}
          <div>
            <div className="text-[11px] text-white/30 uppercase tracking-widest mb-5">Impact numbers</div>
            <div className="grid grid-cols-3 gap-2">
              {[
                { n: "−65%", l: "Manual effort" },
                { n: "−78%", l: "Error rate" },
                { n: "96%", l: "Forecast accuracy" },
                { n: "−52%", l: "Escalations" },
                { n: "−89%", l: "Failures" },
                { n: "500+", l: "Branches" },
              ].map((r) => (
                <div key={r.l} className="bg-white/3 border border-white/6 rounded-xl p-4 hover:bg-white/5 transition-colors">
                  <div className="text-[24px] text-white font-medium leading-none mb-1.5" style={{fontFamily:"'Playfair Display',serif"}}>{r.n}</div>
                  <div className="text-[11px] text-white/35">{r.l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Pipeline visual */}
          <div className="bg-white/3 border border-white/6 rounded-2xl overflow-hidden">
            <div className="px-5 py-3.5 border-b border-white/6 flex items-center justify-between">
              <div className="text-[12px] text-white/50 font-medium">Automation pipeline</div>
              <div className="flex items-center gap-1.5 text-[11px] text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Live
              </div>
            </div>
            <div className="p-4 flex flex-col gap-1.5">
              {[
                { icon: "📥", text: "New request received", badge: "Trigger", active: false },
                { icon: "🧠", text: "Claude AI classifies & routes", badge: "AI", active: true },
                { icon: "⚡", text: "Make routes to correct team", badge: "Auto", active: false },
                { icon: "💬", text: "AI drafts response", badge: "AI", active: true },
                { icon: "✅", text: "Resolved & logged", badge: "Done", active: false },
              ].map((p, i) => (
                <div key={i}>
                  <div className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-[12px] ${p.active ? "bg-white text-black" : "bg-white/4 text-white/50"}`}>
                    <span>{p.icon}</span>
                    <span className="flex-1">{p.text}</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full ${p.active ? "bg-black/10 text-black/60" : "bg-white/8 text-white/30"}`}>{p.badge}</span>
                  </div>
                  {i < 4 && <div className="w-px h-2 bg-white/8 mx-auto" />}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
