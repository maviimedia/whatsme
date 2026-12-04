"use client";

import { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import type { Doc, Id } from "@/convex/_generated/dataModel";
import { useToast } from "./Toast";
import ConfirmModal from "./ConfirmModal";

const CATEGORY_STYLE: Record<string, { icon: string; bg: string }> = {
  Greeting: { icon: "ri-hand-heart-line", bg: "bg-wadark" },
  Invoice: { icon: "ri-file-list-3-line", bg: "bg-wadeep" },
  Offer: { icon: "ri-price-tag-3-line", bg: "bg-[#B7791F]" },
  Reminder: { icon: "ri-alarm-line", bg: "bg-[#5B6ABF]" },
  Receipt: { icon: "ri-receipt-line", bg: "bg-[#6A7BA2]" },
  Support: { icon: "ri-customer-service-2-line", bg: "bg-[#128C7E]" },
  General: { icon: "ri-chat-3-line", bg: "bg-wasub" },
};

function fileStyle(name: string) {
  const ext = name.split(".").pop()?.toLowerCase() || "";
  if (ext === "pdf") return { icon: "ri-file-pdf-2-line", bg: "bg-[#D93025]" };
  if (["png", "jpg", "jpeg", "webp", "gif"].includes(ext))
    return { icon: "ri-image-line", bg: "bg-[#7B61FF]" };
  if (["doc", "docx"].includes(ext)) return { icon: "ri-file-word-2-line", bg: "bg-[#2B579A]" };
  if (["xls", "xlsx", "csv"].includes(ext)) return { icon: "ri-file-excel-2-line", bg: "bg-[#217346]" };
  return { icon: "ri-file-line", bg: "bg-wasub" };
}

function dateLabel(ts: number) {
  const d = new Date(ts);
  const now = new Date();
  if (d.toDateString() === now.toDateString()) return "Today";
  const y = new Date(now);
  y.setDate(now.getDate() - 1);
  if (d.toDateString() === y.toDateString()) return "Yesterday";
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

type ConfirmState = { kind: "forever" | "empty"; id?: Id<"templates"> } | null;

export default function TrashSection({
  templates,
  onBack,
}: {
  templates: Doc<"templates">[] | undefined;
  onBack: () => void;
}) {
  const toast = useToast();
  const [confirm, setConfirm] = useState<ConfirmState>(null);
  const restore = useMutation(api.templates.restore);
  const removeForever = useMutation(api.templates.removeForever);
  const emptyTrash = useMutation(api.templates.emptyTrash);

  const list = templates ?? [];

  async function handleConfirm() {
    if (!confirm) return;
    const c = confirm;
    setConfirm(null);
    if (c.kind === "forever" && c.id) {
      await removeForever({ id: c.id });
      toast("Template deleted forever");
    } else if (c.kind === "empty") {
      await emptyTrash({});
      toast("Trash emptied");
    }
  }

  return (
    <div className="flex-1 min-h-0 flex flex-col">
      <header className="h-[52px] shrink-0 bg-white border-b border-waline flex items-center gap-2 px-4">
        <h2 className="text-[15px] font-medium flex-1">Trash</h2>
        {list.length > 0 && (
          <button
            type="button"
            onClick={() => setConfirm({ kind: "empty" })}
            className="h-9 px-3.5 rounded-[6px] bg-white border border-waline text-[14px] font-medium text-danger hover:bg-[#F0F2F5]"
          >
            Empty trash
          </button>
        )}
        <button
          type="button"
          onClick={onBack}
          className="h-9 px-3.5 rounded-[6px] bg-white border border-waline text-[14px] font-medium hover:bg-[#F0F2F5]"
        >
          Back to templates
        </button>
      </header>

      <div className="flex-1 min-h-0 overflow-y-auto">
        <div className="max-w-[760px] px-4 py-4">
          {templates === undefined && (
            <p className="text-[13px] text-wasub py-6 text-center">Loading...</p>
          )}
          {templates !== undefined && list.length === 0 && (
            <div className="text-center py-10">
              <span className="w-14 h-14 rounded-full bg-wapanel flex items-center justify-center mx-auto">
                <i className="ri-file-shred-line text-[24px] text-wasub"></i>
              </span>
              <p className="text-[15px] font-medium mt-3">Trash is empty</p>
              <p className="text-[13px] text-wasub mt-1">Deleted templates will appear here.</p>
            </div>
          )}
          <div className="flex flex-col gap-2">
            {list.map((t) => {
              const style =
                t.attachments.length > 0
                  ? fileStyle(t.attachments[0].name)
                  : CATEGORY_STYLE[t.category] ?? CATEGORY_STYLE.General;
              return (
                <div
                  key={t._id}
                  className="flex items-center gap-2.5 bg-white border border-waline rounded-[8px] px-3 py-2.5"
                >
                  <span
                    className={`w-10 h-10 rounded-full ${style.bg} text-white flex items-center justify-center text-[19px] shrink-0`}
                  >
                    <i className={style.icon}></i>
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-[15px] font-medium leading-[1.35] truncate">{t.name}</p>
                    <p className="text-[13px] text-wasub leading-[1.4] truncate">
                      {t.category} • Deleted {dateLabel(t.deletedAt ?? t._creationTime)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      await restore({ id: t._id });
                      toast("Template restored");
                    }}
                    className="h-8 px-3 rounded-[6px] border border-waline bg-white text-[13px] font-medium shrink-0 hover:bg-[#F0F2F5]"
                  >
                    Restore
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirm({ kind: "forever", id: t._id })}
                    className="h-8 px-3 rounded-[6px] text-[13px] font-medium text-danger shrink-0 hover:bg-[#F0F2F5]"
                  >
                    Delete forever
                  </button>
                </div>
              );
            })}
          </div>
          {list.length > 0 && (
            <p className="text-[12px] text-wasub mt-3 px-0.5">
              Templates in Trash are deleted forever after 30 days.
            </p>
          )}
        </div>
      </div>
      <div className="h-[56px] lg:hidden shrink-0"></div>

      {confirm && (
        <ConfirmModal
          title={confirm.kind === "empty" ? "Empty trash?" : "Delete forever?"}
          text={
            confirm.kind === "empty"
              ? "All templates in Trash will be permanently deleted."
              : "This template will be permanently deleted."
          }
          confirmLabel={confirm.kind === "empty" ? "Empty Trash" : "Delete"}
          onCancel={() => setConfirm(null)}
          onConfirm={handleConfirm}
        />
      )}
    </div>
  );
}
