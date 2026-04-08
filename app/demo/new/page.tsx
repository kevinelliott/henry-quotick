"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import Nav from "../../components/Nav";

interface LineItem {
  id: number;
  description: string;
  qty: number;
  unitPrice: number;
}

const TAX_RATE = 0.085;

let nextId = 3;

export default function NewQuotePage() {
  const [client, setClient] = useState({ name: "", email: "", phone: "", address: "" });
  const [lineItems, setLineItems] = useState<LineItem[]>([
    { id: 1, description: "Labor - Plumbing Repair", qty: 3, unitPrice: 95 },
    { id: 2, description: "Parts & Materials", qty: 1, unitPrice: 145 },
  ]);
  const [submitted, setSubmitted] = useState(false);
  const [quoteLink, setQuoteLink] = useState("");

  const subtotal = lineItems.reduce((sum, item) => sum + item.qty * item.unitPrice, 0);
  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;

  const updateItem = useCallback(
    (id: number, field: keyof LineItem, value: string | number) => {
      setLineItems((prev) =>
        prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
      );
    },
    []
  );

  const addItem = () => {
    setLineItems((prev) => [
      ...prev,
      { id: nextId++, description: "", qty: 1, unitPrice: 0 },
    ]);
  };

  const removeItem = (id: number) => {
    setLineItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleSend = () => {
    const quoteId = "q-" + Date.now();
    const quote = {
      id: quoteId,
      client: client.name || "Client",
      email: client.email,
      amount: total,
      status: "Pending" as const,
      date: new Date().toISOString().slice(0, 10),
    };

    const stored = localStorage.getItem("quotick_quotes");
    const quotes = stored ? JSON.parse(stored) : [];
    quotes.unshift(quote);
    localStorage.setItem("quotick_quotes", JSON.stringify(quotes));

    const link = window.location.origin + "/q/demo-quote";
    setQuoteLink(link);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Nav />
        <div className="max-w-lg mx-auto px-4 sm:px-6 py-20 text-center animate-fade-in">
          <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6 animate-checkmark">
            <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-[#1e3a5f] mb-2">Quote Sent!</h2>
          <p className="text-slate-500 mb-8">
            {client.name ? `${client.name} will` : "Your client will"} receive a link to approve from their phone.
          </p>

          <div className="bg-white border border-slate-200 rounded-xl p-5 mb-6 text-left">
            <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold mb-2">
              Shareable Link
            </p>
            <div className="flex items-center gap-2">
              <code className="flex-1 text-sm text-[#1e3a5f] bg-slate-50 px-3 py-2 rounded-lg overflow-x-auto">
                {quoteLink}
              </code>
              <button
                onClick={() => navigator.clipboard.writeText(quoteLink)}
                className="text-xs bg-[#1e3a5f] text-white px-3 py-2 rounded-lg hover:bg-[#162d4a] transition-colors font-medium shrink-0"
              >
                Copy
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/q/demo-quote"
              className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-6 py-3 rounded-xl transition-colors"
            >
              Preview Client View
            </Link>
            <Link
              href="/demo"
              className="border border-slate-200 hover:bg-slate-50 text-[#1e3a5f] font-semibold px-6 py-3 rounded-xl transition-colors"
            >
              Back to Dashboard
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Nav />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <Link href="/demo" className="text-slate-400 hover:text-[#1e3a5f] transition-colors text-sm">
            ← Dashboard
          </Link>
          <span className="text-slate-300">/</span>
          <span className="text-[#1e3a5f] font-semibold text-sm">New Quote</span>
        </div>

        <h1 className="text-2xl font-bold text-[#1e3a5f] mb-8">Create Quote</h1>

        {/* Client Info */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 mb-6">
          <h2 className="font-semibold text-[#1e3a5f] mb-4">Client Information</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { label: "Client Name", key: "name", placeholder: "Sarah Johnson", type: "text" },
              { label: "Email", key: "email", placeholder: "sarah@example.com", type: "email" },
              { label: "Phone", key: "phone", placeholder: "(555) 000-0000", type: "tel" },
              { label: "Address", key: "address", placeholder: "42 Maple St, Phoenix AZ", type: "text" },
            ].map(({ label, key, placeholder, type }) => (
              <div key={key}>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                  {label}
                </label>
                <input
                  type={type}
                  placeholder={placeholder}
                  value={client[key as keyof typeof client]}
                  onChange={(e) => setClient((prev) => ({ ...prev, [key]: e.target.value }))}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-[#1e3a5f] placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-500 transition-colors"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Line Items */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 mb-6">
          <h2 className="font-semibold text-[#1e3a5f] mb-4">Line Items</h2>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-slate-400 text-xs uppercase tracking-wider border-b border-slate-100">
                  <th className="text-left pb-3 pr-4">Description</th>
                  <th className="text-right pb-3 px-4 w-20">Qty</th>
                  <th className="text-right pb-3 px-4 w-28">Unit Price</th>
                  <th className="text-right pb-3 pl-4 w-28">Total</th>
                  <th className="w-8"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {lineItems.map((item) => (
                  <tr key={item.id}>
                    <td className="py-3 pr-4">
                      <input
                        type="text"
                        value={item.description}
                        onChange={(e) => updateItem(item.id, "description", e.target.value)}
                        placeholder="Description"
                        className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm text-[#1e3a5f] placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-500 transition-colors"
                      />
                    </td>
                    <td className="py-3 px-4">
                      <input
                        type="number"
                        value={item.qty}
                        min="0"
                        onChange={(e) => updateItem(item.id, "qty", parseFloat(e.target.value) || 0)}
                        className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm text-right text-[#1e3a5f] focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-500 transition-colors"
                      />
                    </td>
                    <td className="py-3 px-4">
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">$</span>
                        <input
                          type="number"
                          value={item.unitPrice}
                          min="0"
                          step="0.01"
                          onChange={(e) => updateItem(item.id, "unitPrice", parseFloat(e.target.value) || 0)}
                          className="w-full border border-slate-200 rounded-lg pl-7 pr-3 py-2 text-sm text-right text-[#1e3a5f] focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-500 transition-colors"
                        />
                      </div>
                    </td>
                    <td className="py-3 pl-4 text-right font-semibold text-[#1e3a5f]">
                      ${(item.qty * item.unitPrice).toFixed(2)}
                    </td>
                    <td className="py-3 pl-2">
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-slate-300 hover:text-red-400 transition-colors text-lg leading-none"
                        aria-label="Remove item"
                      >
                        ×
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <button
            onClick={addItem}
            className="mt-4 text-orange-500 hover:text-orange-600 font-semibold text-sm transition-colors"
          >
            + Add Line Item
          </button>

          {/* Totals */}
          <div className="mt-6 pt-6 border-t border-slate-100 ml-auto max-w-xs space-y-2">
            <div className="flex justify-between text-sm text-slate-500">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm text-slate-500">
              <span>Tax (8.5%)</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-base font-bold text-[#1e3a5f] pt-2 border-t border-slate-200">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Notes */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 mb-8">
          <h2 className="font-semibold text-[#1e3a5f] mb-3">Notes to Client</h2>
          <textarea
            defaultValue="Price locked for 14 days. 50% deposit required upon approval."
            rows={3}
            className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-[#1e3a5f] placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-500 transition-colors resize-none"
          />
        </div>

        <button
          onClick={handleSend}
          className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 rounded-xl text-lg transition-colors"
        >
          Send Quote — ${total.toFixed(2)}
        </button>
      </div>
    </div>
  );
}
