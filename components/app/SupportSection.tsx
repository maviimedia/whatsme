"use client";

import { useState } from "react";
import FaqItem from "@/components/FaqItem";

const FAQS = [
  {
    q: "How do I share a template on WhatsApp?",
    a: "Open any template and tap Share. First share the message — if the template has files, a download link for them is added to the message automatically. After that, you can also share the files themselves as a second step. You pick the contact inside WhatsApp.",
  },
  {
    q: "Can I attach files to a template?",
    a: "Yes. You can attach PDF, Word, Excel, images and most other file types to a template. Files are stored safely with the template and can be downloaded from the preview anytime.",
  },
  {
    q: "Is WhatsMe free?",
    a: "Yes, WhatsMe is completely free during the beta period. Paid plans will only arrive later with new V2 features.",
  },
  {
    q: "Where is my data stored?",
    a: "Your templates and their files are stored securely against your own account. Only you can see and use them.",
  },
];

export default function SupportSection() {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const filtered = FAQS.filter(
    (f) => !q || f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q)
  );

  return (
    <div className="flex-1 min-h-0 flex flex-col">
      <header className="h-[52px] shrink-0 bg-white border-b border-waline flex items-center px-4">
        <p className="text-[15px] font-medium">Support</p>
      </header>
      <div className="flex-1 min-h-0 overflow-y-auto px-4 py-4 pb-20 lg:pb-4">
        <div className="max-w-[720px]">
          <div className="bg-white border border-waline rounded-[8px] p-5 flex flex-col sm:flex-row sm:items-center gap-4">
            <span className="w-12 h-12 rounded-full bg-brandtint flex items-center justify-center shrink-0">
              <i className="ri-mail-line text-[22px] text-waink"></i>
            </span>
            <div className="flex-1 min-w-0">
              <p className="text-[15px] font-medium">Need help? Email us</p>
              <p className="text-[13px] text-wasub leading-[1.55] mt-0.5">
                For any question or problem, write to us at{" "}
                <span className="font-medium text-waink">help@maviimedia.com</span> and our
                team will help you from there.
              </p>
            </div>
            <a
              href="mailto:help@maviimedia.com"
              className="h-10 px-4 rounded-[6px] bg-brand text-waink text-[14px] font-medium flex items-center justify-center gap-1.5 hover:bg-brandhover transition-colors shrink-0"
            >
              <i className="ri-mail-send-line text-[16px]"></i>Email Support
            </a>
          </div>

          <p className="text-[15px] font-medium mt-6">Frequently Asked Questions</p>
          <div className="flex items-center gap-2.5 bg-white border border-waline rounded-[6px] pl-3 pr-2 h-10 mt-3 max-w-[420px]">
            <i className="ri-search-line text-[17px] text-wasub shrink-0"></i>
            <input
              type="text"
              placeholder="Search questions"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-transparent text-[14px] placeholder:text-wasub outline-none"
            />
            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setQuery("")}
                className="w-6 h-6 rounded-[4px] flex items-center justify-center text-[15px] text-wasub shrink-0 hover:bg-[#F0F2F5]"
              >
                <i className="ri-close-line"></i>
              </button>
            )}
          </div>
          <div className="mt-1">
            {filtered.length === 0 && (
              <p className="text-[13px] text-wasub py-4">No questions match your search.</p>
            )}
            {filtered.map((f) => (
              <FaqItem key={f.q} question={f.q} answer={f.a} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}