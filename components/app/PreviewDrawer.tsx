"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import type { Doc } from "@/convex/_generated/dataModel";

type Attachment = Doc<"templates">["attachments"][number];

function renderBody(body: string) {
  const parts = body.split(/(\*[^*\n]+\*|_[^_\n]+_|~[^~\n]+~|```[^`]+```)/g);
  return parts.map((p, i) => {
    if (p.startsWith("```") && p.endsWith("```"))
      return <span key={i} className="font-mono text-[13px] bg-black/5 rounded px-1">{p.slice(3, -3)}</span>;
    if (p.startsWith("*") && p.endsWith("*") && p.length > 2)
      return <strong key={i} className="font-semibold">{p.slice(1, -1)}</strong>;
    if (p.startsWith("_") && p.endsWith("_") && p.length > 2)
      return <em key={i}>{p.slice(1, -1)}</em>;
    if (p.startsWith("~") && p.endsWith("~") && p.length > 2)
      return <s key={i}>{p.slice(1, -1)}</s>;
    return <span key={i}>{p}</span>;
  });
}

function FileCard({ file }: { file: Attachment }) {
  const url = useQuery(api.files.getUrl, { storageId: file.storageId });
  return (
    <a
      href={url ?? undefined}
      target="_blank"
      rel="noreferrer"
      className="flex items-center gap-2.5 bg-black/[0.04] rounded-[6px] px-2.5 py-2 mb-1.5"
    >
      <i className="ri-file-line text-[20px] text-wasub shrink-0"></i>
      <span className="flex-1 min-w-0">
        <span className="block truncate text-[13px] font-medium leading-[1.3]">{file.name}</span>
        <span className="block text-[11px] text-wasub leading-[1.3]">{(file.size / 1024).toFixed(1)} KB</span>
      </span>
      <i className="ri-download-2-line text-[16px] text-wasub shrink-0"></i>
    </a>
  );
}

export default function PreviewDrawer({
  open,
  name,
  body,
  attachments,
  onClose,
}: {
  open: boolean;
  name: string;
  body: string;
  attachments: Attachment[];
  onClose: () => void;
}) {
  const time = new Date().toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).toLowerCase();

  return (
    <div
      className={`fixed inset-0 z-50 ${open ? "" : "pointer-events-none"}`}
      aria-hidden={!open}
    >
      <div
        className={`absolute inset-0 bg-black/30 transition-opacity duration-[250ms] ${
          open ? "opacity-100" : "opacity-0"
        }`}
        onClick={onClose}
      ></div>
      <aside
        className={`absolute bg-white flex flex-col shadow-[-8px_0_28px_rgba(11,20,26,0.16)] inset-x-0 bottom-0 max-h-[88dvh] rounded-t-[12px] lg:inset-y-0 lg:left-auto lg:right-0 lg:w-[420px] lg:max-h-none lg:rounded-none transition-transform duration-[250ms] ease-out ${
          open
            ? "translate-y-0 lg:translate-x-0"
            : "translate-y-full lg:translate-y-0 lg:translate-x-full"
        }`}
      >
        <header className="h-[52px] shrink-0 bg-wapanel border-b border-waline flex items-center gap-2 px-3.5">
          <span className="w-8 h-8 rounded-full bg-wadeep text-white flex items-center justify-center text-[13px] font-medium shrink-0">W</span>
          <div className="flex-1 min-w-0">
            <p className="text-[14px] font-medium leading-[1.3] truncate">{name || "Untitled"}</p>
            <p className="text-[12px] text-wasub leading-[1.3]">Preview</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="w-9 h-9 rounded-[6px] flex items-center justify-center text-[19px] text-wasub hover:bg-[#F0F2F5]"
          >
            <i className="ri-close-line"></i>
          </button>
        </header>
        <div className="flex-1 overflow-y-auto bg-wachtabg px-4 py-4">
          <div className="flex justify-center mb-3">
            <span className="bg-white text-[11px] text-wasub rounded-[6px] px-2.5 py-1 shadow-sm">Today</span>
          </div>
          <div className="flex justify-end">
            <div className="max-w-[85%] bg-wabubble rounded-[8px] rounded-tr-none px-2.5 pt-2 pb-1.5 shadow-sm">
              {attachments.map((f) => (
                <FileCard key={f.storageId} file={f} />
              ))}
              <p className="text-[14px] leading-[1.5] whitespace-pre-wrap break-words px-0.5">
                {renderBody(body || "Your message will appear here.")}
              </p>
              <span className="flex items-center justify-end gap-1 mt-0.5">
                <span className="text-[11px] text-wasub">{time}</span>
                <i className="ri-check-double-line text-[15px] text-watick"></i>
              </span>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}