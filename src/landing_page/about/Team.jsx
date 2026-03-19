const team = [
  {
    name: "Arjun Mehta",
    role: "Co-founder & CEO",
    bio: "Ex-Goldman Sachs. Built trading systems for 15 years before starting Trady.",
    initials: "AM",
    color: "from-blue-500 to-indigo-600",
  },
  {
    name: "Priya Sharma",
    role: "Co-founder & CTO",
    bio: "IIT Bombay alumna. Previously Engineering Lead at Razorpay.",
    initials: "PS",
    color: "from-violet-500 to-purple-600",
  },
  {
    name: "Rohan Gupta",
    role: "Chief Product Officer",
    bio: "Former PM at Groww. Passionate about building intuitive fintech products.",
    initials: "RG",
    color: "from-emerald-500 to-teal-600",
  },
  {
    name: "Neha Joshi",
    role: "Chief Risk Officer",
    bio: "20+ years in risk management. Ex-NSE and SEBI advisory board member.",
    initials: "NJ",
    color: "from-orange-500 to-rose-600",
  },
  {
    name: "Vikram Singh",
    role: "VP Engineering",
    bio: "Distributed systems expert. Leads our low-latency trading infrastructure team.",
    initials: "VS",
    color: "from-cyan-500 to-blue-600",
  },
  {
    name: "Ananya Kapoor",
    role: "Head of Design",
    bio: "Design philosophy: every interaction should feel effortless and delightful.",
    initials: "AK",
    color: "from-pink-500 to-rose-500",
  },
];

export default function Team() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-xs font-semibold text-blue-600 uppercase tracking-widest mb-2">The Team</p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
            People behind the platform
          </h2>
          <p className="text-slate-500 text-lg max-w-xl mx-auto">
            A team of experienced professionals from finance, technology, and design — all united by one goal.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {team.map((member) => (
            <div
              key={member.name}
              className="group bg-slate-50 border border-slate-100 rounded-2xl p-6 hover:shadow-xl hover:bg-white transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${member.color} flex items-center justify-center text-white font-extrabold text-lg shrink-0 shadow-lg`}>
                  {member.initials}
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">{member.name}</h3>
                  <p className="text-xs text-blue-600 font-semibold mt-0.5">{member.role}</p>
                </div>
              </div>
              <p className="text-sm text-slate-500 mt-4 leading-relaxed">{member.bio}</p>

              <div className="flex items-center gap-2 mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <button className="w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white transition-colors">
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </button>
                <button className="w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center text-slate-400 hover:bg-sky-500 hover:text-white transition-colors">
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-blue-50 border border-blue-100 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h4 className="font-bold text-slate-900">Want to join the team?</h4>
            <p className="text-sm text-slate-500 mt-0.5">We're hiring across engineering, design, and finance.</p>
          </div>
          <button className="px-6 py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-xl hover:bg-blue-700 transition-colors whitespace-nowrap">
            View Open Roles →
          </button>
        </div>
      </div>
    </section>
  );
}