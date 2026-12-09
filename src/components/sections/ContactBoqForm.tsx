"use client";

import React, { useState } from "react";
import { Send, MessageCircle, CheckCircle2, Mail } from "lucide-react";
import { siteConfig, buildWhatsAppUrl } from "@/config/site";

export function ContactBoqForm() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [siteLocation, setSiteLocation] = useState("");
  const [requirementType, setRequirementType] = useState(
    "Wholesale Bulk Plant BOQ"
  );
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const formattedMsg = `*NANDI NURSERY & GARDENS — DIRECT DESK INQUIRY*
Name: ${name}
Organization / Residence: ${company || "Individual"}
Phone: ${phone}
Delivery Location: ${siteLocation}
Inquiry Type: ${requirementType}

Details / Plant Schedule:
${message}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-white rounded-2xl p-8 border border-stone-200 text-center space-y-4 shadow-xs">
        <div className="w-14 h-14 mx-auto rounded-full bg-emerald-100 flex items-center justify-center">
          <CheckCircle2 className="w-8 h-8 text-emerald-800" />
        </div>
        <h3 className="text-2xl font-bold font-display text-stone-950">
          Requisition Ready for Transmission
        </h3>
        <p className="text-xs sm:text-sm text-stone-600 max-w-md mx-auto leading-relaxed">
          Click below to send your compiled inquiry instantly to our sourcing
          officers via WhatsApp or Email for farm-gate pricing and live stock
          photographs.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <a
            href={buildWhatsAppUrl(formattedMsg)}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-3 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white font-bold text-xs inline-flex items-center gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Send on WhatsApp Now</span>
          </a>
          <a
            href={`mailto:${siteConfig.contact.rfqEmail}?subject=${encodeURIComponent(
              `${requirementType} - ${name}`
            )}&body=${encodeURIComponent(formattedMsg)}`}
            className="px-5 py-3 rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-bold text-xs inline-flex items-center gap-2"
          >
            <Mail className="w-4 h-4" />
            <span>Send via Email</span>
          </a>
        </div>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="text-xs text-stone-500 underline pt-2 cursor-pointer"
        >
          Modify Inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl p-6 sm:p-8 border border-stone-200 shadow-xs space-y-5"
    >
      <div>
        <span className="text-[11px] font-mono uppercase tracking-wider font-bold text-emerald-800">
          BOQ &amp; GARDEN DESIGN DESK
        </span>
        <h2 className="text-2xl font-extrabold font-display text-stone-950 mt-0.5">
          Submit Plant Schedule or Garden Request
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-stone-700 mb-1">
            Full Name *
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-800"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-stone-700 mb-1">
            Company / Villa / Project Name
          </label>
          <input
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Optional for homeowners"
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
            Delivery City / Site Location *
          </label>
          <input
            type="text"
            required
            value={siteLocation}
            onChange={(e) => setSiteLocation(e.target.value)}
            placeholder="City & State"
            className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-800"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-stone-700 mb-1">
          Requirement Category
        </label>
        <select
          value={requirementType}
          onChange={(e) => setRequirementType(e.target.value)}
          className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs bg-white"
        >
          <option value="Wholesale Bulk Plant BOQ">
            Wholesale Bulk Plant BOQ (Trees / Palms / Shrubs)
          </option>
          <option value="Home / Villa Garden Landscaping">
            Home / Villa Turnkey Garden &amp; Lawn Setup
          </option>
          <option value="Terrace / Balcony Garden Combo">
            Terrace / Balcony Garden &amp; Fruit Pots
          </option>
          <option value="Natural Lawn Turf Rolls">
            Fresh Lawn Grass Carpet Rolls (Korean Velvet / Bermuda 419)
          </option>
          <option value="Commercial Fruit Orchard Saplings">
            High-Density Grafted Fruit Orchard Saplings
          </option>
          <option value="Corporate Biophilic Indoor Plants">
            Corporate Office Indoor Greenery &amp; AMC
          </option>
        </select>
      </div>

      <div>
        <label className="block text-xs font-semibold text-stone-700 mb-1">
          Species List, Quantities, Heights or Lawn Sq. Ft. *
        </label>
        <textarea
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Example: 200 Peltophorum (10ft), 1,500 Dwarf Ixora, 4,000 sq ft Korean Velvet lawn grass to Bengaluru..."
          className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-800"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <a
          href={buildWhatsAppUrl(formattedMsg)}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-white font-bold text-xs inline-flex items-center gap-1.5"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Direct WhatsApp Desk</span>
        </a>
        <button
          type="submit"
          className="px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold text-xs inline-flex items-center gap-2 shadow-sm cursor-pointer"
        >
          <Send className="w-3.5 h-3.5" />
          <span>Prepare &amp; Submit Requisition</span>
        </button>
      </div>
    </form>
  );
}
