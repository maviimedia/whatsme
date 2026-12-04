"use client";

import { useState } from "react";

export default function FaqItem({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="faq-item border-b border-waline">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-3 py-4 text-left"
      >
        <span className="flex-1 text-[17px] font-medium">{question}</span>
        <i
          className="ri-add-line faq-icon text-[20px] text-wasub transition-transform shrink-0"
          style={{ transform: open ? "rotate(45deg)" : "" }}
        ></i>
      </button>
      {!open ? null : (
        <div className="pb-4">
          <p className="text-[15px] text-wasub leading-[1.6]">{answer}</p>
        </div>
      )}
    </div>
  );
}