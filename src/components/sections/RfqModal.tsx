"use client";

import React, { useState } from "react";
import {
  X,
  MessageCircle,
  CheckCircle2,
  Trash2,
  Send,
  Sprout,
  Mail,
} from "lucide-react";
import { useQuote } from "@/context/QuoteContext";
import { siteConfig, buildWhatsAppUrl } from "@/config/site";

export function RfqModal() {
  const {
    items,
    isModalOpen,
    closeModal,
    updateQty,
    removeItem,
    clearQuote,
    presetNote,
    toastMessage,
  } = useQuote();

  const [buyerType, setBuyerType] = useState<
    "commercial" | "home-garden" | "orchard" | "reseller"
  >("commercial");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const estimatedSubtotal = items.reduce(
    (sum, item) => sum + item.quantity * item.unitPriceMin,
    0
  );

  const buildSummaryText = () => {
    const lines = [
      `*NANDI NURSERY & GARDENS — PLANT QUOTATION REQUEST*`,
      `Buyer Profile: ${buyerType.toUpperCase()}`,
      name ? `Contact Name: ${name}` : "",
      phone ? `Phone: ${phone}` : "",
      city ? `Delivery City/Site: ${city}` : "",
      items.length > 0 ? `\nSelected Species (${items.length}):` : "",
      ...items.map(
        (i, idx) =>
          `${idx + 1}. ${i.name} (${i.bagSize}) x ${i.quantity} units (~₹${(
            i.quantity * i.unitPriceMin
          ).toLocaleString("en-IN")})`
      ),
      items.length > 0
        ? `Estimated Plant Baseline: ₹${estimatedSubtotal.toLocaleString("en-IN")}`
        : "",
      notes || presetNote ? `\nNotes / BOQ: ${notes || presetNote}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    return lines;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      {/* Live Add-to-Quote Toast */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#0c1f17] text-white px-5 py-3.5 rounded-xl shadow-2xl border border-emerald-700/80 flex items-center gap-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="text-xs sm:text-sm font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* Modal Overlay */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-stone-950/75 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="rfq-modal-title"
        >
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-stone-200">
            <div className="bg-[#0c1f17] text-white px-6 py-5 flex items-center justify-between sticky top-0 z-10">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-bold block">
                  WHOLESALE BOQ &amp; GARDEN CONSULTATION
                </span>
                <h2
                  id="rfq-modal-title"
                  className="text-xl font-bold font-display text-white"
                >
                  Request Plant Quotation (RFQ)
                </h2>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  closeModal();
                }}
                aria-label="Close Quotation Modal"
                className="p-2 rounded-xl bg-emerald-900/60 hover:bg-emerald-800 text-stone-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {submitted ? (
                <div className="py-8 text-center space-y-4">
                  <div className="w-14 h-14 mx-auto rounded-full bg-emerald-100 flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8 text-emerald-800" />
                  </div>
                  <h3 className="text-2xl font-bold font-display text-stone-950">
                    Requisition Prepared Successfully
                  </h3>
                  <p className="text-sm text-stone-600 max-w-md mx-auto">
                    Send your formatted plant schedule directly to our agronomy
                    team on WhatsApp or Email for instant farm-gate pricing and
                    live yard photos.
                  </p>
                  <div className="flex flex-wrap justify-center gap-3 pt-2">
                    <a
                      href={buildWhatsAppUrl(buildSummaryText())}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-3 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-2"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Transmit on WhatsApp Now</span>
                    </a>
                    <a
                      href={`mailto:${siteConfig.contact.rfqEmail}?subject=${encodeURIComponent(
                        "Plant Requisition / Quote Request - Nandi Nursery"
                      )}&body=${encodeURIComponent(buildSummaryText())}`}
                      className="px-5 py-3 rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-bold text-xs flex items-center gap-2"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Open in Email App</span>
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="text-xs text-stone-500 underline pt-2"
                  >
                    Edit requisition details
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Quote Basket Summary */}
                  {items.length > 0 && (
                    <div className="bg-[#faf9f5] rounded-2xl p-4 border border-stone-200 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono uppercase tracking-wider font-bold text-emerald-900">
                          Selected Species Basket ({items.length})
                        </span>
                        <button
                          type="button"
                          onClick={clearQuote}
                          className="text-[11px] text-stone-500 hover:text-red-600 underline"
                        >
                          Clear all
                        </button>
                      </div>
                      <div className="space-y-2 max-h-44 overflow-y-auto pr-1">
                        {items.map((item) => (
                          <div
                            key={`${item.speciesId}-${item.bagSize}`}
                            className="flex items-center justify-between gap-3 bg-white p-2.5 rounded-xl border border-stone-200 text-xs"
                          >
                            <div className="min-w-0 flex-1">
                              <div className="font-bold text-stone-900 truncate">
                                {item.name}
                              </div>
                              <div className="text-[10px] font-mono text-stone-500">
                                {item.bagSize} • From ₹{item.unitPriceMin}/unit
                              </div>
                            </div>
                            <input
                              type="number"
                              min={1}
                              value={item.quantity}
                              onChange={(e) =>
                                updateQty(
                                  item.speciesId,
                                  item.bagSize,
                                  Number(e.target.value) || 1
                                )
                              }
                              aria-label={`Quantity for ${item.name}`}
                              className="w-20 px-2 py-1 rounded-lg border border-stone-300 font-mono text-right text-xs"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                removeItem(item.speciesId, item.bagSize)
                              }
                              aria-label={`Remove ${item.name}`}
                              className="p-1 text-stone-400 hover:text-red-600"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                      <div className="flex justify-between items-center pt-2 border-t border-stone-200 text-xs font-mono">
                        <span className="text-stone-600">
                          Estimated Plant Baseline:
                        </span>
                        <span className="font-bold text-emerald-950 text-sm">
                          ₹{estimatedSubtotal.toLocaleString("en-IN")}
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Buyer Profile Selector */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-stone-800 mb-2 font-mono">
                      I am inquiring as a:
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                      {[
                        { id: "commercial", label: "Landscape / Infra" },
                        { id: "home-garden", label: "Home / Villa Garden" },
                        { id: "orchard", label: "Farm / Orchard" },
                        { id: "reseller", label: "Nursery Reseller" },
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() =>
                            setBuyerType(
                              opt.id as
                                | "commercial"
                                | "home-garden"
                                | "orchard"
                                | "reseller"
                            )
                          }
                          className={`p-2.5 rounded-xl border font-semibold text-center transition-all ${
                            buyerType === opt.id
                              ? "bg-[#0c1f17] text-white border-emerald-900"
                              : "bg-stone-50 text-stone-700 border-stone-200 hover:border-stone-300"
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Contact Details */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full name / Company"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-800"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98..."
                        className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-800"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1">
                        Delivery City / Site *
                      </label>
                      <input
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="e.g., Bengaluru / Chennai"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-800"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">
                      Plant Schedule, Quantities or Garden Design Brief
                    </label>
                    <textarea
                      rows={3}
                      value={notes || presetNote}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="List plant names, target height, lawn sq. ft., or residential garden dimensions..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-800"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-stone-100">
                    <span className="text-[11px] text-stone-500 flex items-center gap-1.5">
                      <Sprout className="w-3.5 h-3.5 text-emerald-700" />
                      Response within 2–4 working hours
                    </span>
                    <div className="flex items-center gap-2.5">
                      <a
                        href={buildWhatsAppUrl(buildSummaryText())}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1.5"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Direct WhatsApp</span>
                      </a>
                      <button
                        type="submit"
                        className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold text-xs flex items-center gap-1.5 shadow-sm cursor-pointer"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Prepare Quote</span>
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
