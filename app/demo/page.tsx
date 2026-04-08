"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Nav from "../components/Nav";

interface Quote {
  id: string;
  client: string;
  email: string;
  amount: number;
  status: "Pending" | "Approved" | "Expired";
  date: string;
}

const DEFAULT_QUOTES: Quote[] = [
  {
    id: "demo-quote",
    client: "Sarah Johnson",
    email: "sarah@example.com",
    amount: 530.25,
    status: "Pending",
    date: "2026-04-05",
  },
  {
    id: "quote-2",
    client: "Robert Chen",
    email: "robert@example.com",
    amount: 1250.0,
    status: "Approved",
    date: "2026-04-01",
  },
  {
    id: "quote-3",
    client: "Maria Garcia",
    email: "maria@example.com",
    amount: 875.5,
    status: "Expired",
    date: "2026-03-20",
  },
];

const STATUS_STYLES: Record<Quote["status"], string> = {
  Pending: "bg-yellow-100 text-yellow-800",
  Approved: "bg-green-100 text-green-800",
  Expired: "bg-slate-100 text-slate-500",
};

export default function DemoDashboard() {
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("quotick_quotes");
    if (stored) {
      try {
        setQuotes(JSON.parse(stored));
      } catch {
        setQuotes(DEFAULT_QUOTES);
        localStorage.setItem("quotick_quotes", JSON.stringify(DEFAULT_QUOTES));
      }
    } else {
      setQuotes(DEFAULT_QUOTES);
      localStorage.setItem("quotick_quotes", JSON.stringify(DEFAULT_QUOTES));
    }
    setMounted(true);
  }, []);

  const total = quotes.length;
  const approved = quotes.filter((q) => q.status === "Approved").length;
  const pending = quotes.filter((q) => q.status === "Pending").length;
  const totalRevenue = quotes
    .filter((q) => q.status === "Approved")
    .reduce((sum, q) => sum + q.amount, 0);

  return (
    <div className="min-h-screen bg-slate-50">
      <Nav />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-[#1e3a5f]">Dashboard</h1>
            <p className="text-slate-500 text-sm mt-1">Mike&apos;s Plumbing Services</p>
          </div>
          <Link
            href="/demo/new"
            className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-5 py-2.5 rounded-xl transition-colors text-sm"
          >
            + New Quote
          </Link>
        </div>

        {/* Stats */}
        {mounted && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
            {[
              { label: "Total Quotes", value: total, color: "text-[#1e3a5f]" },
              { label: "Pending", value: pending, color: "text-yellow-600" },
              { label: "Approved", value: approved, color: "text-green-600" },
              {
                label: "Revenue Approved",
                value: `$${totalRevenue.toFixed(2)}`,
                color: "text-[#1e3a5f]",
              },
            ].map((stat) => (
              <div key={stat.label} className="bg-white rounded-xl border border-slate-200 p-5">
                <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
                <div className="text-slate-500 text-xs mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        )}

        {/* Quotes table */}
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <h2 className="font-semibold text-[#1e3a5f]">Recent Quotes</h2>
          </div>
          {!mounted ? (
            <div className="px-6 py-10 text-center text-slate-400 text-sm">Loading…</div>
          ) : quotes.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <p className="text-slate-400 mb-4">No quotes yet.</p>
              <Link
                href="/demo/new"
                className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-bold px-6 py-3 rounded-xl transition-colors"
              >
                Create Your First Quote
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                    <th className="text-left px-6 py-3">Client</th>
                    <th className="text-left px-6 py-3">Email</th>
                    <th className="text-left px-6 py-3">Date</th>
                    <th className="text-right px-6 py-3">Amount</th>
                    <th className="text-center px-6 py-3">Status</th>
                    <th className="px-6 py-3"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {quotes.map((q) => (
                    <tr key={q.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 font-medium text-[#1e3a5f]">{q.client}</td>
                      <td className="px-6 py-4 text-slate-500">{q.email}</td>
                      <td className="px-6 py-4 text-slate-500">{q.date}</td>
                      <td className="px-6 py-4 text-right font-semibold text-[#1e3a5f]">
                        ${q.amount.toFixed(2)}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold ${STATUS_STYLES[q.status]}`}
                        >
                          {q.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        {q.id === "demo-quote" ? (
                          <Link
                            href="/q/demo-quote"
                            className="text-orange-500 hover:text-orange-600 font-medium text-xs"
                          >
                            View →
                          </Link>
                        ) : (
                          <span className="text-slate-300 text-xs">View →</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <p className="text-center text-slate-400 text-xs mt-6">
          Demo mode · Data saved in your browser · 3 quotes remaining on Free plan
        </p>
      </div>
    </div>
  );
}
