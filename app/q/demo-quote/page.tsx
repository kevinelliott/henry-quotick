"use client";

import { useState } from "react";
import Link from "next/link";

const QUOTE = {
  from: {
    name: "Mike's Plumbing Services",
    phone: "(602) 555-0147",
    email: "mike@mikesplumbing.com",
    license: "LIC #AZ-PL-88423",
  },
  to: {
    name: "Sarah Johnson",
    address: "42 Maple St",
    city: "Phoenix, AZ 85004",
    email: "sarah@example.com",
  },
  id: "QT-2026-0042",
  date: "April 5, 2026",
  expires: "April 19, 2026",
  lineItems: [
    { description: "Labor - Plumbing Repair", qty: 3, unit: "hrs", unitPrice: 95, total: 285 },
    { description: "Parts & Materials", qty: 1, unit: "lot", unitPrice: 145, total: 145 },
  ],
  notes: "Price locked for 14 days. 50% deposit required upon approval.",
};

const subtotal = QUOTE.lineItems.reduce((s, i) => s + i.total, 0);
const tax = subtotal * 0.085;
const total = subtotal + tax;

export default function QuoteViewPage() {
  const [approved, setApproved] = useState(false);

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Top bar */}
      <div className="bg-[#1e3a5f] text-white px-4 py-3 text-center text-sm">
        <span className="opacity-70">Quote sent by </span>
        <span className="font-semibold">{QUOTE.from.name}</span>
        <span className="opacity-70"> via Quotick</span>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Quote card */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden mb-6">
          {/* Header */}
          <div className="bg-[#1e3a5f] px-6 py-6 text-white">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-xl font-bold mb-0.5">{QUOTE.from.name}</div>
                <div className="text-blue-200 text-sm">{QUOTE.from.phone}</div>
                <div className="text-blue-200 text-sm">{QUOTE.from.email}</div>
                <div className="text-blue-300 text-xs mt-1">{QUOTE.from.license}</div>
              </div>
              <div className="text-right shrink-0">
                <div className="text-sm text-blue-200 mb-0.5">Quote #{QUOTE.id}</div>
                <div className="text-sm text-blue-200">{QUOTE.date}</div>
              </div>
            </div>
          </div>

          {/* To */}
          <div className="px-6 py-5 border-b border-slate-100 bg-slate-50">
            <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Prepared For</div>
            <div className="font-bold text-[#1e3a5f] text-lg">{QUOTE.to.name}</div>
            <div className="text-slate-500 text-sm">{QUOTE.to.address}</div>
            <div className="text-slate-500 text-sm">{QUOTE.to.city}</div>
          </div>

          {/* Line items */}
          <div className="px-6 py-5">
            <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">Services &amp; Materials</div>
            <table className="w-full text-sm">
              <thead>
                <tr className="text-slate-400 text-xs border-b border-slate-100">
                  <th className="text-left pb-2 font-semibold">Description</th>
                  <th className="text-right pb-2 font-semibold w-16">Qty</th>
                  <th className="text-right pb-2 font-semibold w-24">Rate</th>
                  <th className="text-right pb-2 font-semibold w-24">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {QUOTE.lineItems.map((item, i) => (
                  <tr key={i}>
                    <td className="py-3 text-[#1e3a5f] font-medium">{item.description}</td>
                    <td className="py-3 text-right text-slate-500">
                      {item.qty} {item.unit}
                    </td>
                    <td className="py-3 text-right text-slate-500">${item.unitPrice.toFixed(2)}</td>
                    <td className="py-3 text-right font-semibold text-[#1e3a5f]">${item.total.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Totals */}
            <div className="mt-5 pt-4 border-t border-slate-200 space-y-2 ml-auto max-w-xs">
              <div className="flex justify-between text-sm text-slate-500">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm text-slate-500">
                <span>Tax (8.5%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-lg font-bold text-[#1e3a5f] pt-2 border-t border-slate-200">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Notes */}
          <div className="mx-6 mb-6 bg-amber-50 border border-amber-200 rounded-xl p-4">
            <div className="text-xs font-semibold text-amber-600 uppercase tracking-wider mb-1">Notes</div>
            <p className="text-sm text-amber-800">{QUOTE.notes}</p>
          </div>

          {/* Expires */}
          <div className="px-6 pb-6 text-center text-sm text-slate-400">
            Quote expires: <span className="font-semibold text-slate-500">{QUOTE.expires}</span>
          </div>
        </div>

        {/* Approve button */}
        {approved ? (
          <div className="bg-white rounded-2xl shadow-sm p-10 text-center animate-fade-in">
            <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-5 animate-checkmark">
              <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-[#1e3a5f] mb-2">Quote Approved!</h2>
            <p className="text-slate-500 mb-1">
              {QUOTE.from.name} has been notified.
            </p>
            <p className="text-slate-400 text-sm">They&apos;ll be in touch to schedule the work.</p>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <p className="text-center text-slate-500 text-sm mb-5">
              By approving, you confirm the scope and pricing above.
            </p>
            <button
              onClick={() => setApproved(true)}
              className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-5 rounded-xl text-xl transition-colors flex items-center justify-center gap-3"
            >
              <span className="text-2xl">✓</span>
              Approve This Quote
            </button>
            <p className="text-center text-slate-400 text-xs mt-4">
              No account needed · Legally binding approval · Secure
            </p>
          </div>
        )}

        {/* Powered by */}
        <div className="text-center mt-8 text-slate-400 text-sm">
          Powered by{" "}
          <Link href="/" className="font-semibold text-[#1e3a5f] hover:text-orange-500 transition-colors">
            Quotick
          </Link>
          {" "}— Professional quotes for tradespeople
        </div>
      </div>
    </div>
  );
}
