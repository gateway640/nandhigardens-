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

  const formattedMsg = `Nandi Nursery & Gardens — Direct Desk Inquiry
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
      <div className="bg-[#fdfbf7] rounded-2xl p-8 border border-[#1f1b16]/10 text-center space-y-4">
        <div className="w-12 h-12 mx-auto rounded-full bg-[#efe9df] flex items-center justify-center">
          <CheckCircle2 className="w-6 h-6 text-[#195e3d]" strokeWidth={1.5} />
        </div>
        <h3 className="text-[22px] font-display font-medium text-[#1a1d19]">
          Requisition prepared
        </h3>
        <p className="text-[14px] text-[#4c534a] max-w-md mx-auto leading-relaxed">
          Send your compiled inquiry via WhatsApp or Email for farm-gate
          pricing and live yard photographs.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <a
            href={buildWhatsAppUrl(formattedMsg)}
            target="_blank"
            rel="noopener noreferrer"
            className="h-10 px-5 rounded-lg bg-[#195e3d] hover:bg-[#102119] text-[#f2ede4] font-medium text-[13px] inline-flex items-center gap-2"
          >
            <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
            <span>Send on WhatsApp</span>
          </a>
          <a
            href={`mailto:${siteConfig.contact.rfqEmail}?subject=${encodeURIComponent(
              `${requirementType} - ${name}`
            )}&body=${encodeURIComponent(formattedMsg)}`}
            className="h-10 px-5 rounded-lg bg-[#102119] hover:bg-[#162b20] text-[#f2ede4] font-medium text-[13px] inline-flex items-center gap-2"
          >
            <Mail className="w-4 h-4" strokeWidth={1.5} />
            <span>Send via email</span>
          </a>
        </div>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="text-[13px] text-[#6c7469] underline pt-2 cursor-pointer"
        >
          Modify inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[#fdfbf7] rounded-2xl p-6 sm:p-8 border border-[#1f1b16]/10 space-y-5"
    >
      <div className="space-y-1">
        <p className="text-[13px] font-medium text-[#195e3d]">
          BOQ &amp; garden consultation desk
        </p>
        <h2 className="text-[24px] font-display font-medium text-[#1a1d19]">
          Submit plant schedule or garden request
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-[13px] font-medium text-[#1a1d19] mb-1.5">
            Full name
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="w-full h-10 px-3.5 rounded-lg border border-[#1f1b16]/15 text-[13px] bg-[#f7f4ee] focus:outline-none focus:border-[#195e3d]"
          />
        </div>
        <div>
          <label className="block text-[13px] font-medium text-[#1a1d19] mb-1.5">
            Company or villa name
          </label>
          <input
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Optional for homeowners"
            className="w-full h-10 px-3.5 rounded-lg border border-[#1f1b16]/15 text-[13px] bg-[#f7f4ee] focus:outline-none focus:border-[#195e3d]"
          />
        </div>
        <div>
          <label className="block text-[13px] font-medium text-[#1a1d19] mb-1.5">
            Phone / WhatsApp
          </label>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91"
            className="w-full h-10 px-3.5 rounded-lg border border-[#1f1b16]/15 text-[13px] bg-[#f7f4ee] focus:outline-none focus:border-[#195e3d]"
          />
        </div>
        <div>
          <label className="block text-[13px] font-medium text-[#1a1d19] mb-1.5">
            Delivery city &amp; state
          </label>
          <input
            type="text"
            required
            value={siteLocation}
            onChange={(e) => setSiteLocation(e.target.value)}
            placeholder="Bengaluru, Karnataka"
            className="w-full h-10 px-3.5 rounded-lg border border-[#1f1b16]/15 text-[13px] bg-[#f7f4ee] focus:outline-none focus:border-[#195e3d]"
          />
        </div>
      </div>

      <div>
        <label className="block text-[13px] font-medium text-[#1a1d19] mb-1.5">
          Requirement category
        </label>
        <select
          value={requirementType}
          onChange={(e) => setRequirementType(e.target.value)}
          className="w-full h-10 px-3.5 rounded-lg border border-[#1f1b16]/15 text-[13px] bg-[#f7f4ee]"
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
            Fresh Lawn Grass Carpet Rolls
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
        <label className="block text-[13px] font-medium text-[#1a1d19] mb-1.5">
          Species list, heights or lawn area
        </label>
        <textarea
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Example: 200 Peltophorum (10ft), 1,500 Dwarf Ixora, 4,000 sq ft Korean Velvet lawn grass to Bengaluru"
          className="w-full p-3.5 rounded-lg border border-[#1f1b16]/15 text-[13px] bg-[#f7f4ee] focus:outline-none focus:border-[#195e3d]"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#1f1b16]/10">
        <a
          href={buildWhatsAppUrl(formattedMsg)}
          target="_blank"
          rel="noopener noreferrer"
          className="h-10 px-4 rounded-lg bg-[#195e3d] hover:bg-[#102119] text-[#f2ede4] font-medium text-[13px] inline-flex items-center gap-2"
        >
          <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
          <span>WhatsApp desk</span>
        </a>
        <button
          type="submit"
          className="h-10 px-5 rounded-lg bg-[#d9a02e] hover:bg-[#e5ae3e] text-[#102119] font-semibold text-[13px] inline-flex items-center gap-2 cursor-pointer"
        >
          <Send className="w-4 h-4" strokeWidth={1.5} />
          <span>Prepare requisition</span>
        </button>
      </div>
    </form>
  );
}
