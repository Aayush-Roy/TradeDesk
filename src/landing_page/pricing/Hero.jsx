export default function PricingHero() {
  return (
    <section className="bg-gradient-to-b from-slate-900 to-slate-800 py-24 px-4 text-center relative overflow-hidden">
      <div className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, #94a3b8 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
      ></div>
      <div className="relative max-w-3xl mx-auto">
        <span className="inline-block bg-emerald-500/10 border border-emerald-400/20 text-emerald-300 text-xs font-semibold px-4 py-1.5 rounded-full mb-5 uppercase tracking-widest">
          Pricing
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-5 leading-tight">
          Honest pricing.{" "}
          <span className="text-emerald-400">No surprises.</span>
        </h1>
        <p className="text-slate-300 text-lg leading-relaxed max-w-xl mx-auto mb-8">
          We believe in complete transparency. Every charge is disclosed upfront — so you always know exactly what you're paying.
        </p>

        <div className="inline-flex bg-white/5 border border-white/10 rounded-2xl p-4 gap-6">
          {[
            { label: "Account Opening", value: "Free" },
            { label: "Delivery Brokerage", value: "₹0" },
            { label: "F&O per order", value: "₹20" },
          ].map((item) => (
            <div key={item.label} className="text-center px-3">
              <p className="text-xl font-extrabold text-white">{item.value}</p>
              <p className="text-xs text-slate-400 mt-0.5">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}