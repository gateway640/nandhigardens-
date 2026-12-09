"use client";

import React, { useState } from "react";
import {
  X,
  MessageCircle,
  CheckCircle2,
  Trash2,
  Send,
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
      `Nandi Nursery & Gardens — Quotation Request`,
      `Buyer Profile: ${buyerType}`,
      name ? `Name: ${name}` : "",
      phone ? `Phone: ${phone}` : "",
      city ? `Delivery City: ${city}` : "",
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
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#102119] text-[#f2ede4] px-4 py-3 rounded-xl shadow-[0_8px_24px_rgba(0,0,0,0.18)] border border-white/15 flex items-center gap-2.5">
          <CheckCircle2 className="w-4 h-4 text-[#d9a02e] shrink-0" strokeWidth={1.5} />
          <span className="text-[13px] font-medium">{toastMessage}</span>
        </div>
      )}

      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#0c1812]/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="rfq-modal-title"
        >
          <div className="bg-[#fdfbf7] rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-[0_16px_40px_rgba(0,0,0,0.2)] border border-[#1f1b16]/12">
            <div className="bg-[#102119] text-[#f2ede4] px-6 py-5 flex items-center justify-between sticky top-0 z-10 border-b border-white/10">
              <div>
                <span className="text-[12px] text-[#d9a02e] block">
                  Wholesale BOQ &amp; garden consultation
                </span>
                <h2
                  id="rfq-modal-title"
                  className="text-[20px] font-display font-medium text-[#f2ede4]"
                >
                  Request quotation
                </h2>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  closeModal();
                }}
                aria-label="Close modal"
                className="h-9 w-9 inline-flex items-center justify-center rounded-lg bg-[#162b20] hover:bg-[#1e372a] text-[#f2ede4] cursor-pointer"
              >
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {submitted ? (
                <div className="py-6 text-center space-y-4">
                  <div className="w-12 h-12 mx-auto rounded-full bg-[#efe9df] flex items-center justify-center">
                    <CheckCircle2
                      className="w-6 h-6 text-[#195e3d]"
                      strokeWidth={1.5}
                    />
                  </div>
                  <h3 className="text-[22px] font-display font-medium text-[#1a1d19]">
                    Requisition prepared
                  </h3>
                  <p className="text-[14px] text-[#4c534a] max-w-md mx-auto">
                    Send your compiled plant schedule directly to our sourcing
                    desk on WhatsApp or Email for farm-gate pricing and live
                    yard photographs.
                  </p>
                  <div className="flex flex-wrap justify-center gap-3 pt-2">
                    <a
                      href={buildWhatsAppUrl(buildSummaryText())}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="h-10 px-5 rounded-lg bg-[#195e3d] hover:bg-[#102119] text-[#f2ede4] font-medium text-[13px] inline-flex items-center gap-2"
                    >
                      <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
                      <span>Send via WhatsApp</span>
                    </a>
                    <a
                      href={`mailto:${siteConfig.contact.rfqEmail}?subject=${encodeURIComponent(
                        "Plant Requisition / Quote Request - Nandi Nursery"
                      )}&body=${encodeURIComponent(buildSummaryText())}`}
                      className="h-10 px-5 rounded-lg bg-[#102119] hover:bg-[#162b20] text-[#f2ede4] font-medium text-[13px] inline-flex items-center gap-2"
                    >
                      <Mail className="w-4 h-4" strokeWidth={1.5} />
                      <span>Open in email</span>
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="text-[13px] text-[#6c7469] underline pt-2 cursor-pointer"
                  >
                    Edit requisition
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {items.length > 0 && (
                    <div className="bg-[#f7f4ee] rounded-xl p-4 border border-[#1f1b16]/10 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[13px] font-medium text-[#1a1d19] tabular-nums">
                          Selected species ({items.length})
                        </span>
                        <button
                          type="button"
                          onClick={clearQuote}
                          className="text-[12px] text-[#6c7469] hover:text-[#1a1d19] underline cursor-pointer"
                        >
                          Clear all
                        </button>
                      </div>
                      <div className="space-y-2 max-h-44 overflow-y-auto pr-1">
                        {items.map((item) => (
                          <div
                            key={`${item.speciesId}-${item.bagSize}`}
                            className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5 bg-[#fdfbf7] p-2.5 rounded-lg border border-[#1f1b16]/10 text-[13px]"
                          >
                            <div className="min-w-0 flex-1">
                              <div className="font-medium text-[#1a1d19] truncate">
                                {item.name}
                              </div>
                              <div className="text-[12px] font-mono text-[#6c7469] tabular-nums">
                                {item.bagSize} • ₹{item.unitPriceMin}/unit
                              </div>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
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
                                className="w-20 h-8 px-2 rounded-md border border-[#1f1b16]/15 font-mono text-right text-[13px] bg-[#f7f4ee] tabular-nums"
                              />
                              <button
                                type="button"
                                onClick={() =>
                                  removeItem(item.speciesId, item.bagSize)
                                }
                                aria-label={`Remove ${item.name}`}
                                className="p-1.5 text-[#6c7469] hover:text-[#dc2626] cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="flex justify-between items-center pt-2 border-t border-[#1f1b16]/10 text-[13px] tabular-nums">
                        <span className="text-[#4c534a]">
                          Estimated baseline
                        </span>
                        <span className="font-mono font-medium text-[#102119]">
                          ₹{estimatedSubtotal.toLocaleString("en-IN")}
                        </span>
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="block text-[13px] font-medium text-[#1a1d19] mb-2">
                      Buyer profile
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[13px]">
                      {[
                        { id: "commercial", label: "Landscape / Infra" },
                        { id: "home-garden", label: "Home / Villa" },
                        { id: "orchard", label: "Orchard / Farm" },
                        { id: "reseller", label: "Reseller" },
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
                          className={`h-10 px-3 rounded-lg border font-medium text-center transition-colors duration-150 cursor-pointer ${
                            buyerType === opt.id
                              ? "bg-[#102119] text-[#f2ede4] border-[#102119]"
                              : "bg-[#f7f4ee] text-[#4c534a] border-[#1f1b16]/12 hover:text-[#1a1d19]"
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[13px] font-medium text-[#1a1d19] mb-1">
                        Name
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full name or firm"
                        className="w-full h-10 px-3 rounded-lg border border-[#1f1b16]/15 text-[13px] bg-[#f7f4ee] focus:outline-none focus:border-[#195e3d]"
                      />
                    </div>
                    <div>
                      <label className="block text-[13px] font-medium text-[#1a1d19] mb-1">
                        Phone / WhatsApp
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91"
                        className="w-full h-10 px-3 rounded-lg border border-[#1f1b16]/15 text-[13px] bg-[#f7f4ee] focus:outline-none focus:border-[#195e3d]"
                      />
                    </div>
                    <div>
                      <label className="block text-[13px] font-medium text-[#1a1d19] mb-1">
                        Delivery city
                      </label>
                      <input
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="City and state"
                        className="w-full h-10 px-3 rounded-lg border border-[#1f1b16]/15 text-[13px] bg-[#f7f4ee] focus:outline-none focus:border-[#195e3d]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[13px] font-medium text-[#1a1d19] mb-1">
                      Plant schedule or garden details
                    </label>
                    <textarea
                      rows={3}
                      value={notes || presetNote}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Species, target height, lawn area, or garden scope"
                      className="w-full p-3 rounded-lg border border-[#1f1b16]/15 text-[13px] bg-[#f7f4ee] focus:outline-none focus:border-[#195e3d]"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#1f1b16]/10">
                    <span className="text-[12px] text-[#6c7469]">
                      Response within 2–4 working hours
                    </span>
                    <div className="flex items-center gap-2.5">
                      <a
                        href={buildWhatsAppUrl(buildSummaryText())}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="h-10 px-4 rounded-lg bg-[#195e3d] hover:bg-[#102119] text-[#f2ede4] font-medium text-[13px] inline-flex items-center gap-1.5"
                      >
                        <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
                        <span>WhatsApp</span>
                      </a>
                      <button
                        type="submit"
                        className="h-10 px-5 rounded-lg bg-[#d9a02e] hover:bg-[#e5ae3e] text-[#102119] font-semibold text-[13px] inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Send className="w-4 h-4" strokeWidth={1.5} />
                        <span>Prepare quote</span>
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
