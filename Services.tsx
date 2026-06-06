export function About() {
  return (
    <section id="about" className="p-12 border-b border-white/6">
      <div className="grid grid-cols-2 gap-12">
        <div>
          <div className="text-[11px] text-white/30 uppercase tracking-widest mb-4">05 — About</div>
          <h2 className="text-[48px] leading-[1.05] tracking-tight text-white mb-8" style={{fontFamily:"'Playfair Display',serif"}}>
            Why I&apos;m<br /><em className="text-white/30">different.</em>
          </h2>
          <div className="flex flex-col gap-4 text-[15px] text-white/45 leading-relaxed font-light">
            <p>I&apos;m an <span className="text-white font-medium">Operations Lead at Chughtai Healthcare</span> — Pakistan&apos;s largest diagnostic network with 500+ branches. Over 5+ years I&apos;ve transformed complex enterprise operations using Lean Six Sigma and cutting-edge AI.</p>
            <p>My background is in operations — not software. I understand bottlenecks, team dynamics, compliance pressures, and what actually needs fixing inside a real organization.</p>
            <p>I don&apos;t bring a solution looking for a problem. I diagnose the problem first, then build the solution. That&apos;s the <span className="text-white font-medium">process-first approach</span> — and it&apos;s why my implementations last.</p>
          </div>
        </div>
        <div className="flex flex-col gap-0">
          {[
            { icon: "🎯", title: "Lean Six Sigma Black Belt", sub: "DMAIC, root cause analysis, statistical process control, continuous improvement" },
            { icon: "🏥", title: "Operations Lead — Chughtai Healthcare", sub: "5+ years across a 500-branch enterprise diagnostic network" },
            { icon: "🤖", title: "AI Implementation Specialist", sub: "Claude, OpenAI, Make, n8n, Zapier — all in production environments" },
            { icon: "📊", title: "Dashboard & Analytics Builder", sub: "Training, budget, and performance intelligence systems for executive teams" },
          ].map((c) => (
            <div key={c.title} className="grid grid-cols-[40px_1fr] gap-4 py-5 border-t border-white/6 last:border-b last:border-white/6">
              <div className="text-xl pt-0.5">{c.icon}</div>
              <div>
                <div className="text-[14px] text-white font-medium mb-1">{c.title}</div>
                <div className="text-[13px] text-white/40 font-light leading-relaxed">{c.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="p-12">
      <div className="bg-white rounded-3xl p-16 text-center">
        <div className="text-[11px] text-black/30 uppercase tracking-widest mb-6">06 — Contact</div>
        <h2 className="text-[56px] leading-[1.05] tracking-tight text-black mb-6" style={{fontFamily:"'Playfair Display',serif"}}>
          Let&apos;s build something<br /><em className="text-black/30">that lasts.</em>
        </h2>
        <p className="text-[16px] text-black/50 max-w-md mx-auto mb-10 font-light leading-relaxed">
          Free 30-minute discovery call. I&apos;ll tell you where AI can help — and where to fix the process first. No commitment.
        </p>
        <div className="flex gap-3 justify-center mb-6">
          <a
            href="mailto:ai.thenextworld76@gmail.com"
            className="bg-black text-white text-[14px] font-medium px-8 py-3.5 rounded-full hover:bg-black/85 transition-colors"
          >
            ai.thenextworld76@gmail.com →
          </a>
          <a
            href="https://www.upwork.com/freelancers/~01981b6b9dc11a428e?mp_source=share"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[14px] text-black/50 px-8 py-3.5 rounded-full border border-black/10 hover:border-black/25 hover:text-black transition-all"
          >
            Upwork profile
          </a>
        </div>
        <div className="text-[12px] text-black/30">Lahore, Pakistan · Available globally · Response within 24 hours</div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="px-12 py-6 border-t border-white/6 flex justify-between items-center">
      <div className="text-[12px] text-white/25">Awais Ahmed · AI Automation & Process Excellence</div>
      <div className="text-[12px] text-white/25">© 2025 · Lahore, Pakistan</div>
    </footer>
  );
}
