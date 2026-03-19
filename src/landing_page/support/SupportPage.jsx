import { useState } from "react";

const faqs = [
  {
    category: "Account",
    questions: [
      {
        q: "How do I open a Trady account?",
        a: "Opening an account takes less than 5 minutes. You'll need your PAN card, Aadhaar number, and a selfie for video KYC. Everything is done online — no paperwork needed.",
      },
      {
        q: "What documents are required for account opening?",
        a: "You need a valid PAN card, Aadhaar card linked to your mobile number, a cancelled cheque or bank statement, and your signature on a white paper.",
      },
      {
        q: "Is there an account opening fee?",
        a: "No. Account opening is completely free on Trady. There's no minimum balance requirement either.",
      },
    ],
  },
  {
    category: "Trading",
    questions: [
      {
        q: "What are the trading hours?",
        a: "Equity markets are open Monday to Friday, 9:15 AM to 3:30 PM IST. Pre-market session runs from 9:00 AM to 9:08 AM. Commodity markets have extended hours.",
      },
      {
        q: "What order types are supported?",
        a: "We support Market, Limit, Stop Loss (SL), Stop Loss Market (SL-M), After Market Order (AMO), Good Till Triggered (GTT), and bracket/cover orders.",
      },
      {
        q: "How do I transfer funds to trade?",
        a: "You can add funds via UPI (instant), NEFT/RTGS, or net banking. Funds added via UPI reflect instantly. Withdrawals are processed within 24 hours on trading days.",
      },
    ],
  },
  {
    category: "Billing",
    questions: [
      {
        q: "When is brokerage deducted?",
        a: "Brokerage is deducted at the time of trade execution. You can view a detailed ledger of all charges in your account statement.",
      },
      {
        q: "How do I download my contract note or P&L statement?",
        a: "Go to Console → Reports → Contract Notes to download daily or monthly contract notes. Tax P&L reports are also available for every financial year.",
      },
    ],
  },
];

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-slate-100 last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-4 text-left gap-4 hover:text-blue-600 transition-colors"
      >
        <span className={`font-medium text-sm ${open ? "text-blue-600" : "text-slate-800"}`}>{q}</span>
        <svg
          className={`w-5 h-5 shrink-0 transition-transform duration-200 ${open ? "rotate-45 text-blue-600" : "text-slate-400"}`}
          fill="none" stroke="currentColor" viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
      </button>
      {open && (
        <p className="text-sm text-slate-500 leading-relaxed pb-4 pr-8">{a}</p>
      )}
    </div>
  );
}

export default function SupportPage() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Contact channels */}
        <div className="grid sm:grid-cols-3 gap-5 mb-16">
          {[
            {
              icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              ),
              title: "Live Chat",
              desc: "Chat with our support team in real-time",
              action: "Start Chat",
              color: "bg-blue-50 text-blue-600",
              btnColor: "bg-blue-600 hover:bg-blue-700 text-white",
            },
            {
              icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              ),
              title: "Email Support",
              desc: "We typically respond within 4 hours",
              action: "Send Email",
              color: "bg-violet-50 text-violet-600",
              btnColor: "bg-violet-600 hover:bg-violet-700 text-white",
            },
            {
              icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              ),
              title: "Phone Support",
              desc: "Mon–Fri, 9 AM to 6 PM IST",
              action: "1800-123-TRADY",
              color: "bg-emerald-50 text-emerald-600",
              btnColor: "bg-emerald-600 hover:bg-emerald-700 text-white",
            },
          ].map((c) => (
            <div key={c.title} className="bg-slate-50 border border-slate-100 rounded-2xl p-6 hover:shadow-lg transition-shadow">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${c.color}`}>
                {c.icon}
              </div>
              <h3 className="font-bold text-slate-900 mb-1">{c.title}</h3>
              <p className="text-sm text-slate-500 mb-4">{c.desc}</p>
              <button className={`text-sm font-semibold px-4 py-2 rounded-lg transition-colors ${c.btnColor}`}>
                {c.action}
              </button>
            </div>
          ))}
        </div>

        {/* FAQs */}
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-slate-900 mb-2">Frequently asked questions</h2>
            <p className="text-slate-500">Quick answers to the most common questions</p>
          </div>

          <div className="space-y-6">
            {faqs.map((section) => (
              <div key={section.category} className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm">
                <div className="bg-slate-50 border-b border-slate-100 px-6 py-3">
                  <h3 className="font-bold text-slate-700 text-sm uppercase tracking-wide">{section.category}</h3>
                </div>
                <div className="px-6">
                  {section.questions.map((q) => (
                    <FAQItem key={q.q} {...q} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}