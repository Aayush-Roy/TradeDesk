const products = [
  {
    icon: "📈",
    name: "Equity Stocks",
    desc: "Buy and sell shares of top companies listed on NSE and BSE with zero delivery brokerage.",
    tag: "Zero Brokerage",
    tagColor: "bg-emerald-50 text-emerald-700",
    features: ["NSE & BSE", "Delivery & Intraday", "Real-time quotes"],
  },
  {
    icon: "⚡",
    name: "Futures & Options",
    desc: "Trade index and stock derivatives with advanced tools, margin calculator, and options chain.",
    tag: "Advanced Trading",
    tagColor: "bg-blue-50 text-blue-700",
    features: ["Options chain", "Greeks analysis", "Margin calculator"],
  },
  {
    icon: "🌱",
    name: "Mutual Funds",
    desc: "Invest in 1000+ direct mutual funds with zero commission. Set up SIPs in minutes.",
    tag: "Zero Commission",
    tagColor: "bg-emerald-50 text-emerald-700",
    features: ["Direct plans", "SIP automation", "Fund comparison"],
  },
  {
    icon: "🚀",
    name: "IPO",
    desc: "Apply for upcoming IPOs easily with UPI mandate. Track allotment status in real-time.",
    tag: "Easy Application",
    tagColor: "bg-violet-50 text-violet-700",
    features: ["UPI mandate", "Allotment alerts", "SME IPOs"],
  },
  {
    icon: "💱",
    name: "Currency",
    desc: "Trade currency derivatives — USD, EUR, GBP pairs on NSE and BSE currency segments.",
    tag: "24/5 Trading",
    tagColor: "bg-amber-50 text-amber-700",
    features: ["USD/INR", "Cross currency", "Night trading"],
  },
  {
    icon: "🏗️",
    name: "Commodities",
    desc: "Trade gold, silver, crude oil and agri commodities on MCX and NCDEX exchanges.",
    tag: "Multi-Exchange",
    tagColor: "bg-orange-50 text-orange-700",
    features: ["MCX & NCDEX", "Gold & Silver", "Crude oil"],
  },
  {
    icon: "🏦",
    name: "Bonds & NCDs",
    desc: "Invest in government securities and corporate bonds for stable, predictable returns.",
    tag: "Stable Returns",
    tagColor: "bg-slate-100 text-slate-700",
    features: ["Govt securities", "Corporate bonds", "Tax-free bonds"],
  },
  {
    icon: "📊",
    name: "ETFs",
    desc: "Buy index ETFs, gold ETFs and sector ETFs with stock-like simplicity and diversification.",
    tag: "Diversified",
    tagColor: "bg-indigo-50 text-indigo-700",
    features: ["Nifty 50 ETF", "Gold ETF", "Sector ETFs"],
  },
];

export default function Universe() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-xs font-semibold text-blue-600 uppercase tracking-widest mb-2">Product Universe</p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
            One platform, infinite possibilities
          </h2>
          <p className="text-slate-500 text-lg max-w-xl mx-auto">
            Trade and invest across all asset classes from a single, unified account.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {products.map((p) => (
            <div
              key={p.name}
              className="group bg-slate-50 border border-slate-100 rounded-2xl p-6 hover:shadow-xl hover:border-blue-100 hover:bg-white transition-all duration-300 cursor-pointer"
            >
              <div className="text-3xl mb-4">{p.icon}</div>
              <div className="flex items-start justify-between gap-2 mb-2">
                <h3 className="font-bold text-slate-900 text-base">{p.name}</h3>
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full shrink-0 ${p.tagColor}`}>
                  {p.tag}
                </span>
              </div>
              <p className="text-sm text-slate-500 leading-relaxed mb-4">{p.desc}</p>
              <ul className="space-y-1.5">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-xs text-slate-500">
                    <div className="w-1 h-1 rounded-full bg-blue-400"></div>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}