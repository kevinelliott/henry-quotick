import Link from "next/link";
import Nav from "../components/Nav";

const PLANS = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    desc: "Try Quotick with your first clients.",
    features: [
      "3 quotes total",
      "Client approval link",
      "Mobile-friendly quote view",
      "Email notification on approval",
      "Quote expiry date",
    ],
    missing: ["Reminders", "PDF export", "Custom branding", "Team access"],
    cta: "Start Free",
    highlight: false,
  },
  {
    name: "Pro",
    price: "$12",
    period: "per month",
    desc: "For working tradespeople who quote regularly.",
    features: [
      "Unlimited quotes",
      "Automatic client reminders",
      "PDF export",
      "Custom logo & branding",
      "Priority email support",
      "Quote analytics",
    ],
    missing: ["Team access"],
    cta: "Start 14-Day Free Trial",
    highlight: true,
  },
  {
    name: "Business",
    price: "$29",
    period: "per month",
    desc: "For small crews and growing businesses.",
    features: [
      "Everything in Pro",
      "Up to 5 team members",
      "Shared quote dashboard",
      "Team activity reports",
      "Assign quotes to team members",
      "Dedicated account support",
    ],
    missing: [],
    cta: "Start 14-Day Free Trial",
    highlight: false,
  },
];

const FAQS = [
  {
    q: "Does my client need to download an app?",
    a: "No. Your client receives a link via text or email. They open it in their browser, review the quote, and tap approve. No account, no app, no friction.",
  },
  {
    q: "Is the approval legally binding?",
    a: "Yes. When a client approves a quote, we capture a timestamp, their IP address, and email confirmation. This creates a clear paper trail of the agreement.",
  },
  {
    q: "Can I use Quotick on my phone at the job site?",
    a: "Absolutely — it's designed mobile-first. You can create and send a quote from your phone in under 2 minutes while still on site.",
  },
  {
    q: "What happens when I use my 3 free quotes?",
    a: "You'll be prompted to upgrade to Pro. Your existing quotes and data are preserved. No quotes are deleted.",
  },
  {
    q: "Can I cancel anytime?",
    a: "Yes. Cancel from your account settings at any time. You'll retain access until the end of your billing period.",
  },
  {
    q: "Do you support teams and multiple users?",
    a: "Yes, on the Business plan. You can add up to 5 team members, each with their own login. Quotes are shared across a single dashboard.",
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-white">
      <Nav />

      {/* Hero */}
      <section className="bg-[#1e3a5f] text-white py-16 px-4 text-center">
        <h1 className="text-4xl font-bold mb-4">Simple Pricing. No Surprises.</h1>
        <p className="text-blue-200 text-lg max-w-xl mx-auto">
          Start free. Upgrade when you need more. Save thousands vs hiring admin staff.
        </p>
      </section>

      {/* Plans */}
      <section className="py-16 px-4 sm:px-6 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <div className="grid sm:grid-cols-3 gap-8">
            {PLANS.map((plan) => (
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
                <div className="text-lg font-bold mb-0.5">{plan.name}</div>
                <div
                  className={`text-sm mb-4 ${plan.highlight ? "text-blue-200" : "text-slate-400"}`}
                >
                  {plan.desc}
                </div>
                <div className="text-4xl font-bold mb-1">{plan.price}</div>
                <div
                  className={`text-sm mb-7 ${plan.highlight ? "text-blue-200" : "text-slate-400"}`}
                >
                  {plan.period}
                </div>

                <div className="space-y-2.5 mb-8">
                  {plan.features.map((f) => (
                    <div key={f} className="flex items-start gap-2 text-sm">
                      <span className="text-green-400 font-bold mt-0.5">✓</span>
                      <span>{f}</span>
                    </div>
                  ))}
                  {plan.missing.map((f) => (
                    <div
                      key={f}
                      className={`flex items-start gap-2 text-sm ${
                        plan.highlight ? "text-blue-300/50" : "text-slate-300"
                      }`}
                    >
                      <span className="font-bold mt-0.5">–</span>
                      <span>{f}</span>
                    </div>
                  ))}
                </div>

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

          <p className="text-center text-slate-400 text-sm mt-8">
            All plans include SSL encryption, 99.9% uptime SLA, and GDPR compliance.
          </p>
        </div>
      </section>

      {/* vs competition */}
      <section className="py-16 px-4 sm:px-6 bg-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-center text-[#1e3a5f] mb-2">
            More affordable than the alternatives
          </h2>
          <p className="text-center text-slate-500 mb-10">
            Enterprise tools designed for office staff — not tradespeople in the field.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-[#1e3a5f] text-white">
                  <th className="text-left px-5 py-4 rounded-tl-xl">Tool</th>
                  <th className="px-5 py-4 text-center">Starting Price</th>
                  <th className="px-5 py-4 text-center">No-Install Client</th>
                  <th className="px-5 py-4 text-center rounded-tr-xl">Setup Time</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Quotick ⭐", "$0 free", "Yes ✓", "2 min"],
                  ["Jobber", "$49/mo", "No ✗", "Hours"],
                  ["ServiceM8", "$29/mo", "No ✗", "Hours"],
                  ["HousecallPro", "$65/mo", "No ✗", "Hours"],
                ].map(([tool, price, install, setup], i) => (
                  <tr key={tool} className={i % 2 === 0 ? "bg-slate-50" : "bg-white"}>
                    <td className="px-5 py-3.5 font-semibold text-[#1e3a5f]">{tool}</td>
                    <td className="px-5 py-3.5 text-center text-slate-600">{price}</td>
                    <td className="px-5 py-3.5 text-center text-slate-600">{install}</td>
                    <td className="px-5 py-3.5 text-center text-slate-600">{setup}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-4 sm:px-6 bg-slate-50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-center text-[#1e3a5f] mb-10">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            {FAQS.map((faq) => (
              <div key={faq.q} className="bg-white rounded-xl border border-slate-200 p-6">
                <h3 className="font-bold text-[#1e3a5f] mb-2">{faq.q}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#1e3a5f] py-16 px-4 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">Start sending quotes today</h2>
        <p className="text-blue-200 mb-8">No credit card required. 3 free quotes included.</p>
        <Link
          href="/demo/new"
          className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-bold px-10 py-4 rounded-xl text-lg transition-colors"
        >
          Start Free — No Credit Card
        </Link>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-8 px-4 text-center text-sm">
        <Link href="/" className="font-bold text-white text-lg">
          Quotick<span className="text-orange-500">.</span>
        </Link>
        <p className="mt-2">© 2026 Quotick. All rights reserved.</p>
      </footer>
    </div>
  );
}
