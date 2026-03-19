const stockTickers = [
  { symbol: "RELIANCE", price: "2,847.30", change: "+1.24%", up: true },
  { symbol: "TCS", price: "3,912.45", change: "+0.68%", up: true },
  { symbol: "HDFCBANK", price: "1,623.80", change: "-0.32%", up: false },
  { symbol: "INFY", price: "1,487.15", change: "+2.11%", up: true },
  { symbol: "ICICIBANK", price: "1,089.60", change: "-0.75%", up: false },
];

function TickerCard({ symbol, price, change, up }) {
  return (
    <div className="flex items-center gap-4 bg-white rounded-xl px-4 py-3 shadow-sm border border-slate-100 hover:shadow-md transition-shadow min-w-[180px]">
      <div className={`w-9 h-9 rounded-lg flex items-center justify-center text-xs font-bold ${up ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-600"}`}>
        {symbol.slice(0, 3)}
      </div>
      <div>
        <p className="text-xs font-semibold text-slate-800">{symbol}</p>
        <p className="text-sm font-bold text-slate-900">₹{price}</p>
      </div>
      <span className={`ml-auto text-xs font-bold px-2 py-0.5 rounded-md ${up ? "text-emerald-600 bg-emerald-50" : "text-red-600 bg-red-50"}`}>
        {change}
      </span>
    </div>
  );
}

function MiniChart({ up }) {
  const pathUp = "M0,40 C20,35 40,20 60,18 S100,10 120,5 S160,2 180,0";
  const pathDown = "M0,0 C20,5 40,18 60,20 S100,30 120,35 S160,38 180,40";
  const color = up ? "#10b981" : "#ef4444";
  return (
    <svg width="60" height="20" viewBox="0 0 180 40" fill="none">
      <path d={up ? pathUp : pathDown} stroke={color} strokeWidth="3" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export default function HomeHero({ navigate }) {
  return (
    <section className="relative bg-gradient-to-b from-slate-50 to-white overflow-hidden">
      {/* Subtle grid background */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, #cbd5e1 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      ></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 rounded-full px-4 py-1.5 mb-6">
              <svg className="w-3.5 h-3.5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="text-blue-700 text-xs font-semibold">India's #1 Rated Stock Broker</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-[1.1] tracking-tight mb-6">
              Invest in <span className="text-blue-600">Stocks,</span>{" "}
              <span className="text-indigo-600">F&O,</span>{" "}
              <br className="hidden md:block" />
              <span className="text-emerald-600">IPO</span> & More
            </h1>

            <p className="text-lg text-slate-500 leading-relaxed mb-8 max-w-lg">
              Trade smarter with zero brokerage on delivery. Access real-time data, advanced charts, and powerful tools — all in one platform built for every investor.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mb-10">
              <button
                onClick={() => navigate("signup")}
                className="px-7 py-3.5 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 active:scale-95 transition-all duration-200 shadow-lg hover:shadow-blue-200 text-sm"
              >
                Open Free Account →
              </button>
              <button
                onClick={() => navigate("products")}
                className="px-7 py-3.5 bg-white border border-slate-200 text-slate-700 font-semibold rounded-xl hover:bg-slate-50 hover:border-slate-300 transition-all duration-200 text-sm shadow-sm"
              >
                Explore Products
              </button>
            </div>

            <div className="flex items-center gap-6">
              {[
                { num: "1Cr+", label: "Active Users" },
                { num: "₹0", label: "Delivery Brokerage" },
                { num: "5 Min", label: "Account Opening" },
              ].map((s) => (
                <div key={s.label} className="text-center">
                  <p className="text-2xl font-extrabold text-slate-900">{s.num}</p>
                  <p className="text-xs text-slate-500 font-medium">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Dashboard mockup */}
          <div className="relative">
            <div className="relative bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden p-5">
              {/* Top bar */}
              <div className="flex items-center justify-between mb-5">
                <div>
                  <p className="text-xs text-slate-400 font-medium">Portfolio Value</p>
                  <p className="text-2xl font-extrabold text-slate-900">₹4,82,340.00</p>
                  <p className="text-xs text-emerald-600 font-semibold mt-0.5">▲ ₹14,230 (+3.04%) Today</p>
                </div>
                <div className="flex gap-1.5">
                  {["1D", "1W", "1M", "1Y"].map((t) => (
                    <button key={t} className={`text-xs px-2.5 py-1 rounded-md font-medium transition-colors ${t === "1M" ? "bg-blue-600 text-white" : "text-slate-500 hover:bg-slate-100"}`}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Chart placeholder */}
              <div className="relative h-36 bg-gradient-to-b from-blue-50 to-white rounded-xl mb-5 overflow-hidden">
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 120" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#2563eb" stopOpacity="0.15" />
                      <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path d="M0,90 C40,85 80,70 120,55 S180,30 220,25 S300,15 340,10 S380,8 400,5 L400,120 L0,120 Z" fill="url(#chartGrad)" />
                  <path d="M0,90 C40,85 80,70 120,55 S180,30 220,25 S300,15 340,10 S380,8 400,5" stroke="#2563eb" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                  <circle cx="400" cy="5" r="4" fill="#2563eb" />
                </svg>
              </div>

              {/* Stock rows */}
              <div className="space-y-2.5">
                {stockTickers.slice(0, 3).map((s) => (
                  <div key={s.symbol} className="flex items-center justify-between bg-slate-50 rounded-xl px-3.5 py-2.5">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${s.up ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-600"}`}>
                        {s.symbol.slice(0, 2)}
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-slate-800">{s.symbol}</p>
                        <p className="text-xs text-slate-400">NSE</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <MiniChart up={s.up} />
                      <div className="text-right">
                        <p className="text-xs font-bold text-slate-900">₹{s.price}</p>
                        <p className={`text-xs font-semibold ${s.up ? "text-emerald-600" : "text-red-500"}`}>{s.change}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -top-4 -right-4 bg-emerald-500 text-white rounded-2xl px-4 py-2 shadow-lg text-xs font-bold">
              +3.04% Today 🚀
            </div>
          </div>
        </div>

        {/* Ticker strip */}
        <div className="mt-14 overflow-hidden">
          <p className="text-xs text-slate-400 font-medium mb-3 uppercase tracking-wider">Live Market</p>
          <div className="flex gap-3 flex-wrap">
            {stockTickers.map((s) => (
              <TickerCard key={s.symbol} {...s} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}