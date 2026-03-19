import { useState } from "react";

const steps = ["Personal Info", "Contact Details", "Set Password"];

function StepIndicator({ currentStep }) {
  return (
    <div className="flex items-center gap-2 mb-8">
      {steps.map((step, i) => (
        <div key={step} className="flex items-center gap-2">
          <div className={`flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold transition-all ${
            i < currentStep ? "bg-emerald-500 text-white" :
            i === currentStep ? "bg-blue-600 text-white" :
            "bg-slate-100 text-slate-400"
          }`}>
            {i < currentStep ? (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
            ) : i + 1}
          </div>
          <span className={`text-xs font-medium hidden sm:block ${i === currentStep ? "text-slate-800" : "text-slate-400"}`}>
            {step}
          </span>
          {i < steps.length - 1 && (
            <div className={`w-8 h-0.5 mx-1 rounded-full transition-colors ${i < currentStep ? "bg-emerald-400" : "bg-slate-200"}`} />
          )}
        </div>
      ))}
    </div>
  );
}

export default function Signup({ navigate }) {
  const [step, setStep] = useState(0);
  const [show, setShow] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [form, setForm] = useState({
    firstName: "", lastName: "", pan: "", dob: "",
    email: "", phone: "", address: "",
    password: "", confirm: "", agree: false,
  });
  const [done, setDone] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const nextStep = () => setStep((s) => Math.min(s + 1, 2));
  const prevStep = () => setStep((s) => Math.max(s - 1, 0));

  if (done) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center px-4">
        <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-md w-full text-center border border-slate-100">
          <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-5">
            <svg className="w-9 h-9 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 mb-2">Account Created! 🎉</h2>
          <p className="text-slate-500 text-sm mb-1">Welcome to Trady, <strong>{form.firstName}</strong>!</p>
          <p className="text-slate-400 text-xs mb-8">Your KYC verification is in progress. You'll receive an email at <span className="text-slate-600 font-medium">{form.email}</span> within 24 hours.</p>
          <button
            onClick={() => navigate("home")}
            className="w-full py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors text-sm"
          >
            Go to Home →
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 flex">
      {/* Left panel */}
      <div className="hidden lg:flex flex-col justify-between bg-gradient-to-b from-slate-900 to-blue-950 w-[420px] shrink-0 px-10 py-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: "radial-gradient(circle at 1px 1px, #94a3b8 1px, transparent 0)",
            backgroundSize: "28px 28px",
          }}
        ></div>
        <div className="relative z-10">
          <button onClick={() => navigate("home")} className="flex items-center gap-2 mb-14">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <span className="text-xl font-bold text-white">Trady<span className="text-blue-400">.</span></span>
          </button>

          <h2 className="text-3xl font-extrabold text-white leading-tight mb-4">
            Start your wealth-building journey today
          </h2>
          <p className="text-slate-300 text-sm leading-relaxed mb-10">
            Join over 1 crore investors who trust Trady for smarter investing. Open your free account in under 5 minutes.
          </p>

          <div className="space-y-4">
            {[
              { icon: "✅", text: "100% free account opening" },
              { icon: "⚡", text: "Instant KYC verification" },
              { icon: "🔒", text: "Bank-grade security" },
              { icon: "📊", text: "Advanced trading tools" },
              { icon: "🌱", text: "Zero commission on mutual funds" },
            ].map((item) => (
              <div key={item.text} className="flex items-center gap-3">
                <span className="text-base">{item.icon}</span>
                <span className="text-sm text-slate-300">{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 bg-white/5 border border-white/10 rounded-2xl p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-sm">R</div>
            <div>
              <p className="text-white text-sm font-semibold">Riya M., Mumbai</p>
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => <span key={i} className="text-amber-400 text-xs">★</span>)}
              </div>
            </div>
          </div>
          <p className="text-slate-300 text-xs leading-relaxed">
            "Opened my account in 4 minutes. The platform is incredibly clean and the zero brokerage on delivery is a game changer."
          </p>
        </div>
      </div>

      {/* Right form panel */}
      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-2 mb-8 justify-center">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <span className="text-xl font-bold text-slate-900">Trady<span className="text-blue-600">.</span></span>
          </div>

          <h1 className="text-2xl font-extrabold text-slate-900 mb-1">Open your free account</h1>
          <p className="text-slate-500 text-sm mb-7">
            Already have an account?{" "}
            <button className="text-blue-600 font-semibold hover:underline">Sign in</button>
          </p>

          <StepIndicator currentStep={step} />

          {/* Step 0 — Personal Info */}
          {step === 0 && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">First Name</label>
                  <input name="firstName" value={form.firstName} onChange={handleChange}
                    placeholder="Rahul" className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition placeholder-slate-400" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Last Name</label>
                  <input name="lastName" value={form.lastName} onChange={handleChange}
                    placeholder="Sharma" className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition placeholder-slate-400" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">PAN Number</label>
                <input name="pan" value={form.pan} onChange={handleChange}
                  placeholder="ABCDE1234F" maxLength={10}
                  className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition placeholder-slate-400 uppercase" />
                <p className="text-xs text-slate-400 mt-1">Required for SEBI compliance</p>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Date of Birth</label>
                <input name="dob" type="date" value={form.dob} onChange={handleChange}
                  className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition text-slate-700" />
              </div>
            </div>
          )}

          {/* Step 1 — Contact Details */}
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Email Address</label>
                <input name="email" type="email" value={form.email} onChange={handleChange}
                  placeholder="rahul@email.com"
                  className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition placeholder-slate-400" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Mobile Number</label>
                <div className="flex">
                  <span className="border border-r-0 border-slate-200 rounded-l-xl px-3 py-2.5 text-sm text-slate-500 bg-slate-50 flex items-center">+91</span>
                  <input name="phone" value={form.phone} onChange={handleChange}
                    placeholder="98765 43210" maxLength={10}
                    className="flex-1 border border-slate-200 rounded-r-xl px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition placeholder-slate-400" />
                </div>
                <p className="text-xs text-slate-400 mt-1">OTP will be sent to this number</p>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Address</label>
                <textarea name="address" value={form.address} onChange={handleChange}
                  rows={3} placeholder="Your complete residential address"
                  className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition placeholder-slate-400 resize-none" />
              </div>
            </div>
          )}

          {/* Step 2 — Set Password */}
          {step === 2 && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Create Password</label>
                <div className="relative">
                  <input name="password" type={show ? "text" : "password"} value={form.password} onChange={handleChange}
                    placeholder="Min. 8 characters"
                    className="w-full border border-slate-200 rounded-xl px-4 py-2.5 pr-10 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition placeholder-slate-400" />
                  <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                    {show ? (
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" /></svg>
                    ) : (
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                    )}
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Confirm Password</label>
                <div className="relative">
                  <input name="confirm" type={showConfirm ? "text" : "password"} value={form.confirm} onChange={handleChange}
                    placeholder="Repeat your password"
                    className={`w-full border rounded-xl px-4 py-2.5 pr-10 text-sm outline-none focus:ring-2 transition placeholder-slate-400 ${
                      form.confirm && form.password !== form.confirm
                        ? "border-red-300 focus:border-red-400 focus:ring-red-100"
                        : "border-slate-200 focus:border-blue-500 focus:ring-blue-100"
                    }`} />
                  <button type="button" onClick={() => setShowConfirm(!showConfirm)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                  </button>
                </div>
                {form.confirm && form.password !== form.confirm && (
                  <p className="text-xs text-red-500 mt-1">Passwords do not match</p>
                )}
              </div>

              {/* Password strength */}
              {form.password && (
                <div>
                  <div className="flex gap-1 mb-1">
                    {[1,2,3,4].map((l) => (
                      <div key={l} className={`h-1 flex-1 rounded-full transition-colors ${
                        form.password.length >= l * 3
                          ? form.password.length >= 12 ? "bg-emerald-500"
                          : form.password.length >= 8 ? "bg-amber-400"
                          : "bg-red-400"
                          : "bg-slate-200"
                      }`} />
                    ))}
                  </div>
                  <p className="text-xs text-slate-400">
                    {form.password.length >= 12 ? "Strong password ✅" : form.password.length >= 8 ? "Fair password" : "Weak — add more characters"}
                  </p>
                </div>
              )}

              <label className="flex items-start gap-2.5 cursor-pointer group">
                <input name="agree" type="checkbox" checked={form.agree} onChange={handleChange}
                  className="mt-0.5 w-4 h-4 accent-blue-600 cursor-pointer" />
                <span className="text-xs text-slate-500 leading-relaxed">
                  I agree to Trady's{" "}
                  <button type="button" className="text-blue-600 hover:underline font-medium">Terms of Service</button>,{" "}
                  <button type="button" className="text-blue-600 hover:underline font-medium">Privacy Policy</button>, and consent to receiving communications.
                </span>
              </label>
            </div>
          )}

          {/* Navigation */}
          <div className="flex gap-3 mt-7">
            {step > 0 && (
              <button
                onClick={prevStep}
                className="flex-1 py-3 border border-slate-200 text-slate-700 font-semibold rounded-xl hover:bg-slate-50 transition text-sm"
              >
                ← Back
              </button>
            )}
            {step < 2 ? (
              <button
                onClick={nextStep}
                className="flex-1 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 active:scale-[0.98] transition text-sm shadow-sm"
              >
                Continue →
              </button>
            ) : (
              <button
                onClick={() => form.agree && form.password === form.confirm && setDone(true)}
                disabled={!form.agree || form.password !== form.confirm}
                className="flex-1 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 active:scale-[0.98] transition text-sm shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Create Account →
              </button>
            )}
          </div>

          <p className="text-xs text-center text-slate-400 mt-5">
            🔒 Your data is encrypted and secure. SEBI registered broker.
          </p>
        </div>
      </div>
    </div>
  );
}