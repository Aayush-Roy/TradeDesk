export default function OpenAccount({ navigate }) {
  return (
    <section className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 rounded-3xl px-8 py-16 text-center shadow-2xl">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-32 translate-x-32 blur-2xl"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-24 -translate-x-24 blur-2xl"></div>

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-6">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
              <span className="text-white/90 text-xs font-medium tracking-wide">Free Account Opening</span>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
              Start your investment journey today
            </h2>
            <p className="text-blue-100 text-lg mb-8 max-w-xl mx-auto leading-relaxed">
              Join 1 crore+ investors who trust Trady for smarter investing. Open your free demat account in under 5 minutes.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={() => navigate("signup")}
                className="px-8 py-3.5 bg-white text-blue-700 font-bold rounded-xl hover:bg-blue-50 active:scale-95 transition-all duration-200 shadow-lg text-sm"
              >
                Open Free Account
              </button>
              <button
                onClick={() => navigate("pricing")}
                className="px-8 py-3.5 bg-white/10 border border-white/25 text-white font-semibold rounded-xl hover:bg-white/20 transition-all duration-200 text-sm"
              >
                View Pricing
              </button>
            </div>

            <p className="text-blue-200/70 text-xs mt-5">
              No hidden charges · Instant KYC · SEBI Regulated
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}