const plans = [
  {
    name: "Delivery",
    price: "₹0",
    desc: "Per order",
    highlight: false,
    features: [
      "Zero brokerage on equity delivery",
      "Real-time market data",
      "Basic charts & screeners",
      "Mobile & web access",
    ],
    tag: null,
  },
  {
    name: "Intraday & F&O",
    price: "₹20",
    desc: "Per executed order",
    highlight: true,
    features: [
      "Flat ₹20 or 0.03% (whichever is lower)",
      "Advanced charting tools",
      "Options chain & analytics",
      "Algo trading support",
    ],
    tag: "Most Popular",
  },
  {
    name: "Mutual Funds",
    price: "₹0",
    desc: "Direct plans, zero commission",
    highlight: false,
    features: [
      "Direct mutual funds",
      "SIP automation",
      "Portfolio tracking",
      "1000+ fund options",
    ],
    tag: null,
  },
];

export default function HomePricing({ navigate }) {
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-xs font-semibold text-blue-600 uppercase tracking-widest mb-2">Transparent Pricing</p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">Simple, honest pricing</h2>
          <p className="text-slate-500 text-lg max-w-xl mx-auto">
            No hidden charges. No surprises. Pay only for what you trade.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-7 transition-all duration-200 hover:-translate-y-1 ${
                plan.highlight
                  ? "bg-blue-600 shadow-2xl shadow-blue-200"
                  : "bg-white border border-slate-100 shadow-sm hover:shadow-lg"
              }`}
            >
              {plan.tag && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-400 text-amber-900 text-xs font-bold px-3 py-1 rounded-full shadow">
                  {plan.tag}
                </span>
              )}
              <h3 className={`font-bold text-lg mb-1 ${plan.highlight ? "text-blue-100" : "text-slate-600"}`}>
                {plan.name}
              </h3>
              <div className="flex items-end gap-1 mb-1">
                <span className={`text-4xl font-extrabold ${plan.highlight ? "text-white" : "text-slate-900"}`}>
                  {plan.price}
                </span>
              </div>
              <p className={`text-sm mb-6 ${plan.highlight ? "text-blue-200" : "text-slate-400"}`}>{plan.desc}</p>

              <ul className="space-y-3 mb-7">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <svg
                      className={`w-4 h-4 mt-0.5 shrink-0 ${plan.highlight ? "text-blue-200" : "text-blue-600"}`}
                      fill="none" stroke="currentColor" viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className={`text-sm ${plan.highlight ? "text-blue-100" : "text-slate-600"}`}>{f}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => navigate("signup")}
                className={`w-full py-3 rounded-xl font-semibold text-sm transition-all duration-200 active:scale-95 ${
                  plan.highlight
                    ? "bg-white text-blue-700 hover:bg-blue-50"
                    : "bg-blue-600 text-white hover:bg-blue-700"
                }`}
              >
                Get Started
              </button>
            </div>
          ))}
        </div>

        <p className="text-center text-xs text-slate-400 mt-8">
          * Brokerage will not exceed SEBI-stipulated maximum limit.{" "}
          <button onClick={() => navigate("pricing")} className="text-blue-600 hover:underline font-medium">
            View full pricing →
          </button>
        </p>
      </div>
    </section>
  );
}