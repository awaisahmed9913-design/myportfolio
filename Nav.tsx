const services = [
  {
    num: "01",
    icon: "⚙️",
    title: "Workflow Optimization",
    desc: "Lean Six Sigma DMAIC methodology to map, diagnose, and structurally fix your processes. Root cause elimination — not surface-level fixes.",
    tags: ["DMAIC", "SOP Design", "Root Cause Analysis", "KPI Design"],
  },
  {
    num: "02",
    icon: "🤖",
    title: "AI Integration & Automation",
    desc: "End-to-end AI workflow automation using Claude, OpenAI, Make, n8n, and Zapier. Built on clean processes so it scales without breaking.",
    tags: ["Claude AI", "OpenAI", "Make", "n8n", "Zapier"],
  },
  {
    num: "03",
    icon: "💬",
    title: "AI Chatbots & Assistants",
    desc: "Custom AI assistants trained on your SOPs, policies, and workflows. For internal teams or customer-facing use. Fully documented on delivery.",
    tags: ["Chatbot Dev", "Knowledge Bots", "SOP Training", "Claude AI"],
  },
];

export default function Services() {
  return (
    <section id="services" className="p-12 border-b border-white/6">
      {/* Header */}
      <div className="flex items-end justify-between mb-12">
        <div>
          <div className="text-[11px] text-white/30 uppercase tracking-widest mb-4">02 — Services</div>
          <h2 className="text-[48px] leading-[1.05] tracking-tight text-white" style={{fontFamily:"'Playfair Display',serif"}}>
            What I<br /><em className="text-white/30">deliver.</em>
          </h2>
        </div>
        <p className="text-[14px] text-white/40 max-w-xs leading-relaxed font-light text-right">
          Every engagement starts with process analysis before any tool is touched.
        </p>
      </div>

      {/* Service cards */}
      <div className="flex flex-col gap-px bg-white/6 rounded-2xl overflow-hidden border border-white/6">
        {services.map((s) => (
          <div
            key={s.num}
            className="bg-[#0d0d0d] p-8 grid grid-cols-[60px_1fr_auto] gap-8 items-start hover:bg-white/3 transition-colors group"
          >
            <div className="text-[11px] text-white/25 font-medium pt-1">{s.num}</div>
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl">{s.icon}</span>
                <h3 className="text-[20px] text-white tracking-tight" style={{fontFamily:"'Playfair Display',serif"}}>{s.title}</h3>
              </div>
              <p className="text-[14px] text-white/45 leading-relaxed font-light mb-5">{s.desc}</p>
              <div className="flex flex-wrap gap-2">
                {s.tags.map((t) => (
                  <span key={t} className="text-[11px] text-white/35 px-3 py-1 rounded-full border border-white/8">{t}</span>
                ))}
              </div>
            </div>
            <div className="text-white/15 group-hover:text-white/40 transition-colors text-xl pt-1">→</div>
          </div>
        ))}
      </div>
    </section>
  );
}
