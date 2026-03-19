export default function SupportHero() {
  return (
    <section className="bg-gradient-to-br from-blue-600 to-indigo-700 py-20 px-4 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      ></div>
      <div className="relative max-w-4xl mx-auto text-center">
        <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-5">
          <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">How can we help?</h1>
        <p className="text-blue-100 text-lg max-w-xl mx-auto mb-8">
          Our support team is available 24/5 to help you with any questions about your account, trades, or platform.
        </p>

        <div className="max-w-lg mx-auto relative">
          <input
            type="text"
            placeholder="Search for answers..."
            className="w-full bg-white rounded-xl px-5 py-3.5 pr-12 text-slate-700 text-sm outline-none shadow-xl placeholder-slate-400"
          />
          <svg className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mt-6">
          {["Account Opening", "Funds Transfer", "KYC Issues", "Trading Help", "Billing"].map((tag) => (
            <button
              key={tag}
              className="px-4 py-1.5 bg-white/10 border border-white/20 text-white text-xs font-medium rounded-full hover:bg-white/20 transition-colors"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}