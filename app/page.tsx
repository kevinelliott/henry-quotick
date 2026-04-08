import Link from "next/link";
import Nav from "./components/Nav";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Nav />

      {/* Hero */}
      <section className="bg-[#1e3a5f] text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-28 text-center">
          <div className="inline-block bg-orange-500/20 text-orange-300 text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
            Built for plumbers, painters, electricians &amp; more
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            Send Professional Quotes<br />
            <span className="text-orange-400">in 2 Minutes</span>
          </h1>
          <p className="text-lg sm:text-xl text-blue-200 max-w-2xl mx-auto mb-10">
            Your client approves from their phone. No app. No back-and-forth.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/demo/new"
              className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-4 rounded-xl text-lg transition-colors"
            >
              Start Free — No Credit Card
            </Link>
            <Link
              href="/q/demo-quote"
              className="border border-white/30 hover:bg-white/10 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-colors"
            >
              See Client View →
            </Link>
          </div>
          <p className="mt-6 text-blue-300 text-sm">Free plan includes 3 quotes · No credit card required</p>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-bold text-center text-[#1e3a5f] mb-4">How It Works</h2>
          <p className="text-center text-slate-500 mb-14">Three steps. Done before you leave the job site.</p>
          <div className="grid sm:grid-cols-3 gap-10">
            {[
              {
                step: "1",
                title: "Create Your Quote",
                desc: "Fill in client details and line items. Labor, parts, anything. Takes 2 minutes.",
                icon: "📋",
              },
              {
                step: "2",
                title: "Share a Link",
                desc: "Send a professional link via text or email. No login needed for your client.",
                icon: "🔗",
              },
              {
                step: "3",
                title: "Client Approves",
                desc: "They tap one button on their phone. You get notified instantly.",
                icon: "✅",
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-16 h-16 bg-[#1e3a5f] text-white rounded-2xl flex items-center justify-center text-2xl mx-auto mb-4">
                  {item.icon}
                </div>
                <div className="text-orange-500 font-bold text-sm mb-2">Step {item.step}</div>
                <h3 className="text-xl font-bold text-[#1e3a5f] mb-2">{item.title}</h3>
                <p className="text-slate-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <div className="text-5xl mb-6">⭐⭐⭐⭐⭐</div>
          <blockquote className="text-2xl sm:text-3xl font-semibold text-[#1e3a5f] leading-snug mb-6">
            "Got approved on-site while still loading my truck."
          </blockquote>
          <div className="flex items-center justify-center gap-3">
            <div className="w-12 h-12 bg-[#1e3a5f] rounded-full flex items-center justify-center text-white font-bold text-lg">
              M
            </div>
            <div className="text-left">
              <div className="font-semibold text-[#1e3a5f]">Mike R.</div>
              <div className="text-slate-500 text-sm">Licensed Plumber, Phoenix AZ</div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-bold text-center text-[#1e3a5f] mb-4">Simple, Honest Pricing</h2>
          <p className="text-center text-slate-500 mb-14">Save thousands vs hiring an office admin to chase approvals.</p>
          <div className="grid sm:grid-cols-3 gap-8">
            {[
              {
                name: "Free",
                price: "$0",
                period: "forever",
                features: ["3 quotes total", "Client approval link", "Mobile-friendly", "Email notifications"],
                cta: "Start Free",
                highlight: false,
              },
              {
                name: "Pro",
                price: "$12",
                period: "per month",
                features: [
                  "Unlimited quotes",
                  "Automatic reminders",
                  "PDF export",
                  "Custom branding",
                  "Priority support",
                ],
                cta: "Start Pro Trial",
                highlight: true,
              },
              {
                name: "Business",
                price: "$29",
                period: "per month",
                features: [
                  "Everything in Pro",
                  "Up to 5 team members",
                  "Team dashboard",
                  "Analytics & reporting",
                  "Dedicated support",
                ],
                cta: "Start Business Trial",
                highlight: false,
              },
            ].map((plan) => (
              <div
                key={plan.name}
                className={`rounded-2xl p-8 border-2 ${
                  plan.highlight
                    ? "bg-[#1e3a5f] border-[#1e3a5f] text-white"
                    : "bg-white border-slate-200 text-[#1e3a5f]"
                }`}
              >
                {plan.highlight && (
                  <div className="bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full inline-block mb-4">
                    MOST POPULAR
                  </div>
                )}
                <div className="text-lg font-semibold mb-1 opacity-80">{plan.name}</div>
                <div className="text-4xl font-bold mb-1">{plan.price}</div>
                <div className={`text-sm mb-6 ${plan.highlight ? "text-blue-200" : "text-slate-400"}`}>
                  {plan.period}
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <span className="text-orange-400 font-bold">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/demo/new"
                  className={`block text-center font-bold py-3 rounded-xl transition-colors ${
                    plan.highlight
                      ? "bg-orange-500 hover:bg-orange-600 text-white"
                      : "bg-[#1e3a5f] hover:bg-[#162d4a] text-white"
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Competitor comparison */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-bold text-center text-[#1e3a5f] mb-4">Why Not the Others?</h2>
          <p className="text-center text-slate-500 mb-12">
            Other tools charge enterprise prices and require your clients to create accounts.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-[#1e3a5f] text-white">
                  <th className="text-left px-5 py-4 rounded-tl-xl">Feature</th>
                  <th className="px-5 py-4 text-center font-bold text-orange-300">Quotick</th>
                  <th className="px-5 py-4 text-center">Jobber</th>
                  <th className="px-5 py-4 text-center rounded-tr-xl">ServiceM8</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Starting price", "$0 free", "$49/mo", "$29/mo"],
                  ["Client needs account", "No ✓", "Yes ✗", "Yes ✗"],
                  ["Mobile approval", "Yes ✓", "Limited", "Limited"],
                  ["Setup time", "2 min ✓", "Hours", "Hours"],
                  ["Approval notifications", "Yes ✓", "Yes", "Yes"],
                  ["No app install needed", "Yes ✓", "No ✗", "No ✗"],
                ].map(([feature, quotick, jobber, s8], i) => (
                  <tr key={feature} className={i % 2 === 0 ? "bg-slate-50" : "bg-white"}>
                    <td className="px-5 py-3.5 font-medium text-[#1e3a5f]">{feature}</td>
                    <td className="px-5 py-3.5 text-center font-semibold text-[#1e3a5f]">{quotick}</td>
                    <td className="px-5 py-3.5 text-center text-slate-500">{jobber}</td>
                    <td className="px-5 py-3.5 text-center text-slate-500">{s8}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-[#1e3a5f] py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to Stop Chasing Approvals?
          </h2>
          <p className="text-blue-200 text-lg mb-8">
            Join tradespeople who get quotes approved faster than ever.
          </p>
          <Link
            href="/demo/new"
            className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-bold px-10 py-4 rounded-xl text-lg transition-colors"
          >
            Start Free — No Credit Card
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm">
          <div className="font-bold text-white text-lg">
            Quotick<span className="text-orange-500">.</span>
          </div>
          <div className="flex gap-6">
            <Link href="/demo" className="hover:text-white transition-colors">Demo</Link>
            <Link href="/pricing" className="hover:text-white transition-colors">Pricing</Link>
            <Link href="/q/demo-quote" className="hover:text-white transition-colors">Sample Quote</Link>
          </div>
          <div>© 2026 Quotick. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
}
