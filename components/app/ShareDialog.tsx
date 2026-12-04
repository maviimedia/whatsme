"use client";

import { useState } from "react";
import { useConvex, useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import type { Doc, Id } from "@/convex/_generated/dataModel";
import { useToast } from "./Toast";

type Attachment = Doc<"templates">["attachments"][number];

function fmtSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function FileRow({ attachment }: { attachment: Attachment }) {
  const url = useQuery(api.files.getUrl, { storageId: attachment.storageId });
  return (
    <div className="flex items-center gap-2.5 border border-waline rounded-[6px] px-3 py-2">
      <i className="ri-file-line text-[17px] text-wasub shrink-0"></i>
      <span className="flex-1 min-w-0">
        <span className="block truncate text-[13px] font-medium">{attachment.name}</span>
        <span className="block text-[12px] text-wasub">{fmtSize(attachment.size)}</span>
      </span>
      {url ? (
        <a
          href={url}
          download={attachment.name}
          className="text-[12px] font-medium text-branddark shrink-0"
        >
          Download
        </a>
      ) : (
        <span className="text-[12px] text-wasub shrink-0">Loading...</span>
      )}
    </div>
  );
}

export default function ShareDialog({
  templateId,
  body,
  attachments,
  onClose,
}: {
  templateId?: Id<"templates">;
  body: string;
  attachments: Attachment[];
  onClose: () => void;
}) {
  const toast = useToast();
  const convex = useConvex();
  const getShareCode = useMutation(api.templates.getShareCode);
  const [shareUrl, setShareUrl] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const hasFiles = attachments.length > 0;

  async function ensureLink(): Promise<string | null> {
    if (shareUrl) return shareUrl;
    if (!templateId) return null;
    const code = await getShareCode({ id: templateId });
    const url = `${window.location.origin}/s/${code}`;
    setShareUrl(url);
    return url;
  }

  async function shareMessage() {
    setBusy(true);
    try {
      let text = body.trim();
      if (hasFiles && templateId) {
        const url = await ensureLink();
        if (url) {
          text = text
            ? `${text}\n\nDownload files: ${url}`
            : `Download files: ${url}`;
        }
      }
      if (navigator.share) {
        try {
          await navigator.share({ text });
          toast("Message shared");
          return;
        } catch {
          return;
        }
      }
      window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
    } finally {
      setBusy(false);
    }
  }

  async function shareFiles() {
    setBusy(true);
    try {
      const files: File[] = [];
      for (const a of attachments) {
        const url = await convex.query(api.files.getUrl, {
          storageId: a.storageId,
        });
        if (!url) continue;
        const res = await fetch(url);
        const blob = await res.blob();
        files.push(new File([blob], a.name, { type: a.type || blob.type }));
      }
      if (files.length === 0) return;
      const nav = navigator as Navigator & {
        canShare?: (data: { files: File[] }) => boolean;
      };
      if (navigator.share && nav.canShare && nav.canShare({ files })) {
        try {
          await navigator.share({ files });
          toast("Files shared");
        } catch {}
        return;
      }
      toast(
        "File sharing is not supported in this browser. The download link in the message will work."
      );
    } finally {
      setBusy(false);
    }
  }

  async function copyLink() {
    const url = await ensureLink();
    if (!url) return;
    try {
      await navigator.clipboard.writeText(url);
      toast("Download link copied");
    } catch {
      toast("Could not copy the link");
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-black/40" onClick={onClose}></div>
      <div className="relative bg-white rounded-[8px] w-full max-w-[420px] shadow-[0_12px_40px_rgba(11,20,26,0.22)] max-h-[88dvh] flex flex-col">
        <header className="flex items-center gap-2 px-4 h-[52px] border-b border-waline shrink-0">
          <p className="flex-1 text-[15px] font-medium">Share Template</p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-9 h-9 rounded-[6px] flex items-center justify-center text-[19px] text-wasub hover:bg-[#F0F2F5]"
          >
            <i className="ri-close-line"></i>
          </button>
        </header>

        <div className="px-4 py-4 overflow-y-auto">
          <div className="flex items-start gap-2 bg-wapanel rounded-[6px] px-3 py-2.5">
            <i className="ri-information-line text-[16px] text-wasub shrink-0 mt-px"></i>
            <p className="text-[13px] leading-[1.5]">
              {hasFiles
                ? "Share the message first, then share the files. Both open WhatsApp — pick the same person both times."
                : "Tap Share Message and pick a person in WhatsApp. The message opens ready to send."}
            </p>
          </div>

          <div className="border border-waline rounded-[8px] p-3 mt-3">
            <div className="flex items-center gap-2">
              <p className="text-[14px] font-medium flex-1">1. Share Message</p>
              <button
                type="button"
                onClick={shareMessage}
                disabled={busy || (!body.trim() && !hasFiles)}
                className="h-9 px-3.5 rounded-[6px] bg-brand text-waink text-[13px] font-medium flex items-center gap-1.5 hover:bg-brandhover transition-colors disabled:opacity-50"
              >
                <i className="ri-whatsapp-line text-[16px]"></i>
                Share Message
              </button>
            </div>
            {body.trim() && (
              <p className="text-[13px] text-wasub leading-[1.5] mt-2 line-clamp-3 whitespace-pre-wrap break-words">
                {body.trim()}
              </p>
            )}
            {hasFiles &&
              (templateId ? (
                shareUrl ? (
                  <p className="text-[13px] text-branddark mt-2 truncate">
                    Download link added: {shareUrl}
                  </p>
                ) : (
                  <p className="text-[13px] text-wasub mt-2">
                    A download link for the files will be added to the message
                    automatically.
                  </p>
                )
              ) : (
                <p className="text-[13px] text-wasub mt-2">
                  Save the template first to add a download link for the files.
                </p>
              ))}
          </div>

          {hasFiles && (
            <div className="border border-waline rounded-[8px] p-3 mt-3">
              <div className="flex items-center gap-2">
                <p className="text-[14px] font-medium flex-1">2. Share Files</p>
                <button
                  type="button"
                  onClick={shareFiles}
                  disabled={busy}
                  className="h-9 px-3.5 rounded-[6px] bg-waink text-white text-[13px] font-medium hover:bg-[#2A3941] transition-colors disabled:opacity-50"
                >
                  Share Files
                </button>
              </div>
              <div className="flex flex-col gap-1.5 mt-2.5">
                {attachments.map((a) => (
                  <FileRow key={a.storageId} attachment={a} />
                ))}
              </div>
              {templateId && (
                <button
                  type="button"
                  onClick={copyLink}
                  className="flex items-center gap-1.5 text-[13px] font-medium text-branddark mt-2.5"
                >
                  <i className="ri-link text-[15px]"></i>
                  {shareUrl ? "Copy download link" : "Get download link"}
                </button>
              )}
            </div>
          )}
        </div>

        <footer className="flex items-center justify-end gap-2 px-4 py-3 border-t border-waline shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="h-9 px-4 rounded-[6px] bg-brand text-waink text-[14px] font-medium hover:bg-brandhover transition-colors"
          >
            Done
          </button>
        </footer>
      </div>
    </div>
  );
}
