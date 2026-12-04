"use client";

import { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import type { Doc, Id } from "@/convex/_generated/dataModel";
import { useToast } from "./Toast";
import ConfirmModal from "./ConfirmModal";
import ShareDialog from "./ShareDialog";

type Mode = "templates" | "favourites";
type Chip = "all" | "text" | "file" | "fav";
type ConfirmState = { kind: "trash"; id: Id<"templates"> } | null;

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
  const sameDay = d.toDateString() === now.toDateString();
  const y = new Date(now);
  y.setDate(now.getDate() - 1);
  if (sameDay) return "Today";
  if (d.toDateString() === y.toDateString()) return "Yesterday";
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

function Preview({ body }: { body: string }) {
  const clean = body.replace(/[*_~`]/g, "");
  return <>{clean}</>;
}

export default function TemplateList({
  mode,
  templates,
  selectedId,
  onSelect,
  onNew,
  collapsed,
}: {
  mode: Mode;
  templates: Doc<"templates">[] | undefined;
  selectedId: string | null;
  onSelect: (id: string) => void;
  onNew: () => void;
  collapsed: boolean;
}) {
  const toast = useToast();
  const [search, setSearch] = useState("");
  const [chip, setChip] = useState<Chip>("all");
  const [menuId, setMenuId] = useState<string | null>(null);
  const [confirm, setConfirm] = useState<ConfirmState>(null);
  const [shareTpl, setShareTpl] = useState<Doc<"templates"> | null>(null);
  const toggleFavorite = useMutation(api.templates.toggleFavorite);
  const moveToTrash = useMutation(api.templates.moveToTrash);
  const duplicate = useMutation(api.templates.duplicate);

  const filtered = (templates ?? []).filter((t) => {
    if (mode === "favourites" && !t.favorite) return false;
    if (chip === "text" && t.attachments.length > 0) return false;
    if (chip === "file" && t.attachments.length === 0) return false;
    if (chip === "fav" && !t.favorite) return false;
    const q = search.trim().toLowerCase();
    if (q && !t.name.toLowerCase().includes(q) && !t.body.toLowerCase().includes(q))
      return false;
    return true;
  });

  async function handleConfirm() {
    if (!confirm) return;
    const c = confirm;
    setConfirm(null);
    try {
      await moveToTrash({ id: c.id });
      toast("Template moved to Trash");
    } catch {
      toast("Something went wrong. Please try again.");
    }
  }

  const menuBtn =
    "w-full flex items-center gap-2.5 px-3 py-2 text-[14px] text-left hover:bg-[#F0F2F5]";

  return (
    <aside
      className={`w-full shrink-0 overflow-hidden bg-white border-r border-waline flex flex-col min-h-0 transition-all duration-[250ms] ease-out ${
        collapsed
          ? "lg:w-0 lg:min-w-0 lg:max-w-0 lg:opacity-0 lg:overflow-hidden lg:border-r-0"
          : "lg:w-[420px] lg:opacity-100"
      }`}
    >
      <header className="h-[52px] shrink-0 flex items-center gap-2 pl-3.5 pr-2.5">
        <img src="/assets/logo.svg" alt="WhatsMe" className="h-8 w-8 object-contain" />
        <span className="text-[18px] font-medium tracking-tight flex-1">
          Whats<span className="text-brand">Me</span>
        </span>
        <button
          type="button"
          onClick={onNew}
          className="h-9 px-3.5 rounded-[6px] bg-brand text-waink text-[14px] font-medium flex items-center gap-1.5 hover:bg-brandhover transition-colors shrink-0 whitespace-nowrap"
        >
          <i className="ri-add-line text-[17px]"></i>New Template
        </button>
      </header>

      <div className="px-3 pb-2">
        <div className="relative flex items-center gap-2.5 bg-wapanel rounded-[6px] pl-3 pr-2 h-9">
          <i className="ri-search-line text-[17px] text-wasub shrink-0"></i>
          <input
            type="text"
            placeholder="Search templates"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-transparent text-[14px] placeholder:text-wasub outline-none pr-7"
          />
          {search && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => setSearch("")}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-6 h-6 rounded-[4px] flex items-center justify-center text-[15px] text-wasub hover:bg-[#F0F2F5]"
            >
              <i className="ri-close-line"></i>
            </button>
          )}
        </div>
      </div>

      <div className="flex gap-1.5 px-3 pb-2.5 overflow-x-auto">
          {(
            [
              ["all", "All"],
              ["text", "Text Only"],
              ["file", "With Files"],
              ["fav", "Favourites"],
            ] as [Chip, string][]
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setChip(key)}
              className={`shrink-0 h-[30px] rounded-[6px] border px-2.5 text-[13px] font-medium transition-colors ${
                chip === key
                  ? "bg-brandtint border-transparent font-semibold"
                  : "border-waline hover:bg-[#F0F2F5]"
              }`}
            >
              {label}
            </button>
          ))}
      </div>

      <ul className="flex-1 overflow-y-auto scroll-stable pb-2" onClick={() => menuId && setMenuId(null)}>
        {templates === undefined && (
          <li className="px-3.5 py-6 text-center text-[13px] text-wasub">Loading...</li>
        )}
        {templates !== undefined && filtered.length === 0 && (
          <li className="px-3.5 py-10 text-center">
            <p className="text-[14px] font-medium">
              {search ? "No results found" : mode === "favourites" ? "No favourites yet" : "No templates yet"}
            </p>
            <p className="text-[13px] text-wasub mt-1 leading-[1.45]">
              {search
                ? "Try a different search."
                : mode === "favourites"
                  ? "Mark a template as favourite and it will show up here."
                  : "Create your first template to get started."}
            </p>
            {search ? (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="mt-3 h-8 px-3 rounded-[6px] border border-waline bg-white text-[13px] font-medium hover:bg-[#F0F2F5]"
              >
                Clear search
              </button>
            ) : mode === "favourites" ? null : (
              <button
                type="button"
                onClick={onNew}
                className="mt-3 h-8 px-3 rounded-[6px] bg-brand text-waink text-[13px] font-medium hover:bg-brandhover"
              >
                New Template
              </button>
            )}
          </li>
        )}
        {filtered.map((t, idx) => {
          const openUp = idx >= filtered.length - 2;
          const style =
            t.attachments.length > 0
              ? fileStyle(t.attachments[0].name)
              : CATEGORY_STYLE[t.category] ?? CATEGORY_STYLE.General;
          return (
            <li
              key={t._id}
              onClick={() => onSelect(t._id)}
              className={`group relative flex gap-2.5 px-3.5 py-2.5 cursor-pointer transition-colors hover:bg-[#F0F2F5] ${
                selectedId === t._id ? "bg-brandtint/60" : ""
              }`}
            >
              <span
                className={`w-10 h-10 rounded-full ${style.bg} text-white flex items-center justify-center text-[19px] shrink-0`}
              >
                <i className={style.icon}></i>
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-[15px] font-medium leading-[1.35] truncate">{t.name}</p>
                <p className="text-[14px] leading-[1.4] truncate h-[20px]">
                  <Preview body={t.body} />
                </p>
                <div className="flex items-center gap-1.5 mt-0.5 text-[13px] text-wasub leading-[1.35]">
                  <span>{t.category}</span>
                  <span>•</span>
                  <span>{dateLabel(t.updatedAt ?? t._creationTime)}</span>
                  <span className="ml-auto flex items-center gap-2 shrink-0">
                    {t.attachments.length > 0 && (
                      <span className="flex items-center gap-0.5">
                        <i className="ri-attachment-line text-[13px]"></i>
                        {t.attachments.length}
                      </span>
                    )}
                    {t.favorite && (
                      <i className="ri-heart-2-fill text-[13px] text-[#E8A100]"></i>
                    )}
                  </span>
                </div>
              </div>
              <div className="relative shrink-0">
                <button
                  type="button"
                  aria-label="Template actions"
                  onClick={(e) => {
                    e.stopPropagation();
                    setMenuId(menuId === t._id ? null : t._id);
                  }}
                  className={`w-7 h-7 rounded-[4px] bg-white border border-waline flex items-center justify-center text-[15px] hover:bg-[#F0F2F5] transition-opacity ${
                    menuId === t._id ? "lg:opacity-100" : "lg:opacity-0 lg:group-hover:opacity-100"
                  }`}
                >
                  <i className="ri-more-2-fill"></i>
                </button>
                {menuId === t._id && (
                  <div className={`absolute right-0 w-52 bg-white border border-waline rounded-[6px] shadow-[0_6px_24px_rgba(11,20,26,0.14)] py-1 z-40 ${openUp ? "bottom-[32px]" : "top-[32px]"}`}>
                      <button
                        type="button"
                        onClick={(e) => { e.stopPropagation(); setMenuId(null); onSelect(t._id); }}
                        className={menuBtn}
                      >
                        <i className="ri-edit-line text-[16px] text-wasub"></i>Open
                      </button>
                      <button
                        type="button"
                        onClick={async (e) => { e.stopPropagation(); setMenuId(null); try { await toggleFavorite({ id: t._id }); toast(t.favorite ? "Removed from favourites" : "Added to favourites"); } catch { toast("Something went wrong. Please try again."); } }}
                        className={menuBtn}
                      >
                        <i className="ri-heart-2-line text-[16px] text-wasub"></i>
                        {t.favorite ? "Remove favourite" : "Add to favourites"}
                      </button>
                      <button
                        type="button"
                        onClick={async (e) => { e.stopPropagation(); setMenuId(null); try { await duplicate({ id: t._id }); toast("Template duplicated"); } catch { toast("Something went wrong. Please try again."); } }}
                        className={menuBtn}
                      >
                        <i className="ri-file-copy-line text-[16px] text-wasub"></i>Duplicate
                      </button>
                      <button
                        type="button"
                        onClick={(e) => { e.stopPropagation(); setMenuId(null); setShareTpl(t); }}
                        className={menuBtn}
                      >
                        <i className="ri-whatsapp-line text-[16px] text-wadark"></i>Share on WhatsApp
                      </button>
                      <button
                        type="button"
                        onClick={(e) => { e.stopPropagation(); setMenuId(null); setConfirm({ kind: "trash", id: t._id }); }}
                        className={`${menuBtn} text-danger`}
                      >
                        <i className="ri-file-shred-line text-[16px]"></i>Delete
                      </button>
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ul>

      <div className="h-[56px] lg:hidden shrink-0"></div>

      {confirm && (
        <ConfirmModal
          title="Delete this template?"
          text="It will move to Trash and can be restored within 30 days."
          confirmLabel="Delete"
          onCancel={() => setConfirm(null)}
          onConfirm={handleConfirm}
        />
      )}
      {shareTpl && (
        <ShareDialog
          templateId={shareTpl._id}
          body={shareTpl.body}
          attachments={shareTpl.attachments}
          onClose={() => setShareTpl(null)}
        />
      )}
    </aside>
  );
}