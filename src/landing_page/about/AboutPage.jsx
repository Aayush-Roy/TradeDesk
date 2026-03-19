const values = [
  {
    icon: "🔒",
    title: "Trust & Transparency",
    desc: "No hidden fees. No conflicts of interest. We make money only when you trade, so our interests are aligned with yours.",
  },
  {
    icon: "⚡",
    title: "Speed & Reliability",
    desc: "99.99% uptime, sub-millisecond order execution, and robust infrastructure built for the most volatile market days.",
  },
  {
    icon: "🎓",
    title: "Education First",
    desc: "We believe informed investors make better decisions. That's why Trady offers free courses, webinars, and research tools.",
  },
  {
    icon: "🌍",
    title: "Inclusive Access",
    desc: "From ₹100 SIPs to institutional-grade trading tools — Trady is built for every type of investor across India.",
  },
];

export default function About() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-blue-600 rounded-3xl p-8 text-white">
            <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center mb-5">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-3">Our Mission</h3>
            <p className="text-blue-100 leading-relaxed text-sm">
              To empower every Indian with the tools, knowledge, and access to build long-term wealth through disciplined investing. We want to bring the sophistication of institutional investing to the individual investor.
            </p>
          </div>

          <div className="bg-slate-900 rounded-3xl p-8 text-white">
            <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center mb-5">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-3">Our Vision</h3>
            <p className="text-slate-300 leading-relaxed text-sm">
              A financially literate India where every citizen participates in the country's growth through capital markets — and where Trady is the trusted partner on every investor's wealth creation journey.
            </p>
          </div>
        </div>

        {/* Values */}
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-slate-900 mb-2">What we stand for</h2>
          <p className="text-slate-500">The principles that guide every decision we make</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {values.map((v) => (
            <div
              key={v.title}
              className="bg-white border border-slate-100 rounded-2xl p-6 hover:shadow-lg transition-shadow duration-200"
            >
              <span className="text-3xl mb-4 block">{v.icon}</span>
              <h4 className="font-bold text-slate-900 mb-2">{v.title}</h4>
              <p className="text-sm text-slate-500 leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}