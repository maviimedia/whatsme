"use client";

import { useEffect, useRef, useState, type MutableRefObject } from "react";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import type { Doc, Id } from "@/convex/_generated/dataModel";
import PreviewDrawer from "./PreviewDrawer";
import ShareDialog from "./ShareDialog";
import ConfirmModal from "./ConfirmModal";
import { useToast } from "./Toast";

const CATEGORIES = ["Invoice", "Greeting", "Offer", "Reminder", "Receipt", "Support", "General"];
const EMOJIS = ["😀", "😁", "😂", "🙂", "😉", "😍", "🙏", "👍", "👏", "🎉", "🔥", "💯", "✅", "⭐", "❤️", "📞", "📧", "📍", "🕒", "💰", "🎁", "🚀", "👋", "🙌"];

type Attachment = Doc<"templates">["attachments"][number];

function fileIcon(name: string) {
  const ext = name.split(".").pop()?.toLowerCase() || "";
  if (ext === "pdf") return "ri-file-pdf-2-line";
  if (["png", "jpg", "jpeg", "webp", "gif"].includes(ext)) return "ri-image-line";
  if (["doc", "docx"].includes(ext)) return "ri-file-word-2-line";
  if (["xls", "xlsx", "csv"].includes(ext)) return "ri-file-excel-2-line";
  return "ri-file-line";
}

function fmtDate(ts: number) {
  return new Date(ts).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function fmtTime(ts: number) {
  return new Date(ts)
    .toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit", hour12: true })
    .toLowerCase();
}

export default function TemplateEditor({
  template,
  onSaved,
  onClose,
  guardRef,
}: {
  template: Doc<"templates"> | null;
  onSaved: (id: Id<"templates">) => void;
  onClose: () => void;
  guardRef: MutableRefObject<((action: () => void) => void) | null>;
}) {
  const isNew = template === null;
  const toast = useToast();
  const [name, setName] = useState(template?.name ?? "");
  const [category, setCategory] = useState(template?.category ?? "General");
  const [body, setBody] = useState(template?.body ?? "");
  const [favorite, setFavorite] = useState(template?.favorite ?? false);
  const [attachments, setAttachments] = useState<Attachment[]>(template?.attachments ?? []);
  const [removedIds, setRemovedIds] = useState<string[]>([]);
  const [dirty, setDirty] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [pop, setPop] = useState<"emoji" | null>(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [discardOpen, setDiscardOpen] = useState(false);
  const pendingAction = useRef<(() => void) | null>(null);
  const dirtyRef = useRef(false);
  const sessionUploads = useRef<Id<"_storage">[]>([]);
  const removedIdsRef = useRef<string[]>([]);
  const [uploading, setUploading] = useState(false);
  const bodyRef = useRef<HTMLTextAreaElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const create = useMutation(api.templates.create);
  const update = useMutation(api.templates.update);
  const toggleFavorite = useMutation(api.templates.toggleFavorite);
  const moveToTrash = useMutation(api.templates.moveToTrash);
  const duplicate = useMutation(api.templates.duplicate);
  const generateUploadUrl = useMutation(api.files.generateUploadUrl);

  useEffect(() => {
    dirtyRef.current = dirty;
  }, [dirty]);

  useEffect(() => {
    removedIdsRef.current = removedIds;
  }, [removedIds]);

  useEffect(() => {
    guardRef.current = (action) => {
      if (dirtyRef.current) {
        pendingAction.current = action;
        setDiscardOpen(true);
      } else {
        action();
      }
    };
    return () => {
      guardRef.current = null;
    };
  }, [guardRef]);

  useEffect(() => {
    return () => {
      const ids = new Set<string>([...sessionUploads.current, ...removedIdsRef.current]);
      ids.forEach((id) => {
        removeFile({ storageId: id as Id<"_storage"> }).catch(() => undefined);
      });
    };
  }, []);
  const removeFile = useMutation(api.files.remove);

  function insertText(text: string) {
    const el = bodyRef.current;
    const start = el?.selectionStart ?? body.length;
    const end = el?.selectionEnd ?? body.length;
    const next = body.slice(0, start) + text + body.slice(end);
    setBody(next);
    setDirty(true);
    requestAnimationFrame(() => {
      el?.focus();
      const pos = start + text.length;
      el?.setSelectionRange(pos, pos);
    });
  }

  function wrap(marker: string) {
    const el = bodyRef.current;
    if (!el) return;
    const start = el.selectionStart ?? body.length;
    const end = el.selectionEnd ?? body.length;
    const sel = body.slice(start, end) || "text";
    const next = body.slice(0, start) + marker + sel + marker + body.slice(end);
    setBody(next);
    setDirty(true);
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start + marker.length, start + marker.length + sel.length);
    });
  }

  async function handleFiles(list: FileList | null) {
    if (!list || list.length === 0) return;
    setUploading(true);
    try {
      const added: Attachment[] = [];
      const files = Array.from(list).filter((file) => {
        if (file.size > 10 * 1024 * 1024) {
          toast("File too large. Maximum size is 10 MB.");
          return false;
        }
        return true;
      });
      for (const file of files) {
        const url = await generateUploadUrl();
        const res = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": file.type || "application/octet-stream" },
          body: file,
        });
        const data = (await res.json()) as { storageId: Id<"_storage"> };
        sessionUploads.current.push(data.storageId);
        added.push({
          storageId: data.storageId,
          name: file.name,
          type: file.type,
          size: file.size,
        });
      }
      setAttachments((prev) => [...prev, ...added]);
      setDirty(true);
      toast("File attached");
    } catch {
      toast("File upload failed. Please try again.");
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  function removeAttachment(storageId: string) {
    setAttachments((prev) => prev.filter((f) => f.storageId !== storageId));
    setRemovedIds((prev) => [...prev, storageId]);
    setDirty(true);
  }

  async function handleFavorite() {
    if (isNew) {
      setFavorite(!favorite);
      return;
    }
    setFavorite(!favorite);
    try {
      await toggleFavorite({ id: template._id });
    } catch {
      setFavorite(favorite);
      toast("Something went wrong. Please try again.");
    }
  }

  async function handleSave() {
    if (!name.trim()) {
      toast("Template name is required");
      return;
    }
    setSaving(true);
    try {
      if (isNew) {
        const id = await create({ name: name.trim(), body, category });
        if (attachments.length > 0) await update({ id, attachments });
        if (favorite) await toggleFavorite({ id });
        for (const rid of removedIds) {
          await removeFile({ storageId: rid as Id<"_storage"> });
        }
        toast("Template saved");
        onSaved(id);
      } else {
        await update({ id: template._id, name: name.trim(), body, category, attachments });
        for (const rid of removedIds) {
          await removeFile({ storageId: rid as Id<"_storage"> });
        }
        setRemovedIds([]);
        setDirty(false);
        toast("Template saved");
      }
    } catch {
      toast("Something went wrong. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDuplicate() {
    if (isNew) return;
    try {
      await duplicate({ id: template._id });
      toast("Template duplicated");
      setMenuOpen(false);
      onClose();
    } catch {
      toast("Something went wrong. Please try again.");
    }
  }

  async function handleDelete() {
    if (isNew) return;
    try {
      await moveToTrash({ id: template._id });
      toast("Template moved to Trash");
      onClose();
    } catch {
      toast("Something went wrong. Please try again.");
    }
  }

  const toolBtn = "w-8 h-8 rounded-[4px] flex items-center justify-center hover:bg-[#F0F2F5] shrink-0";

  return (
    <div className="flex-1 min-h-0 flex flex-col animate-editor-in">
      <header className="h-[52px] shrink-0 bg-white border-b border-waline flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-4">
        <button
          type="button"
          onClick={() => {
            if (dirty) {
              pendingAction.current = onClose;
              setDiscardOpen(true);
            } else {
              onClose();
            }
          }}
          aria-label="Back"
          className="lg:hidden w-9 h-9 rounded-[6px] flex items-center justify-center text-[19px] text-wasub hover:bg-[#F0F2F5] shrink-0"
        >
          <i className="ri-arrow-left-line"></i>
        </button>
        <div className="flex-1 min-w-0">
          <p className="text-[14px] sm:text-[15px] font-semibold truncate">{isNew ? "New Template" : name || "Untitled"}</p>
          <p className="text-[12px] text-wasub flex items-center gap-1.5 truncate">
            <span className={`w-2 h-2 rounded-full shrink-0 ${dirty ? "bg-[#E8A100]" : "bg-brand"}`}></span>
            {dirty ? "Unsaved changes" : "Saved"}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setPreviewOpen(true)}
          className="h-9 px-3 rounded-[6px] border border-waline text-[14px] font-medium flex items-center gap-1.5 hover:bg-[#F0F2F5] shrink-0"
        >
          <i className="ri-eye-line text-[17px]"></i>
          <span className="hidden sm:inline">Preview</span>
        </button>
        <button
          type="button"
          onClick={() => setShareOpen(true)}
          className="h-9 px-3 rounded-[6px] border border-waline text-[14px] font-medium flex items-center gap-1.5 hover:bg-[#F0F2F5] shrink-0"
        >
          <i className="ri-share-forward-line text-[17px]"></i>
          <span className="hidden sm:inline">Share</span>
        </button>
        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="h-9 px-4 rounded-[6px] bg-brand text-waink text-[14px] font-semibold whitespace-nowrap hover:bg-brandhover transition-colors disabled:opacity-60 shrink-0"
        >
          {saving ? "Saving..." : "Save"}
        </button>
        {!isNew && (
          <div className="relative shrink-0">
            <button
              type="button"
              aria-label="More actions"
              onClick={() => setMenuOpen(!menuOpen)}
              className="w-9 h-9 rounded-[6px] flex items-center justify-center text-[19px] text-wasub hover:bg-[#F0F2F5]"
            >
              <i className="ri-more-2-fill"></i>
            </button>
            {menuOpen && (
              <div className="absolute right-0 top-[42px] w-48 bg-white border border-waline rounded-[6px] shadow-[0_6px_24px_rgba(11,20,26,0.14)] py-1 z-40">
                <button
                  type="button"
                  onClick={handleDuplicate}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-[14px] text-left hover:bg-[#F0F2F5]"
                >
                  <i className="ri-file-copy-line text-[16px] text-wasub"></i>Duplicate
                </button>
                <button
                  type="button"
                  onClick={() => { setMenuOpen(false); setConfirmDelete(true); }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 text-[14px] text-left text-danger hover:bg-[#F0F2F5]"
                >
                  <i className="ri-file-shred-line text-[16px]"></i>Delete
                </button>
              </div>
            )}
          </div>
        )}
      </header>

      <div className="flex-1 min-h-0 overflow-y-auto scroll-stable flex flex-col">
        <div className="flex-1 flex flex-col w-full min-w-0 px-4 py-4 min-h-0">
          <div className="bg-white border border-waline rounded-[8px] p-4 flex-1 flex flex-col">
            <label className="block text-[13px] font-medium">Template Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => { setName(e.target.value); setDirty(true); }}
              placeholder="Template name"
              className="w-full h-10 border border-waline rounded-[6px] px-3 mt-1.5 text-[14px] font-medium outline-none focus:border-brand"
            />

            <div className="flex gap-3 mt-3">
              <div className="flex-1">
                <label className="block text-[13px] font-medium">Category</label>
                <select
                  value={category}
                  onChange={(e) => { setCategory(e.target.value); setDirty(true); }}
                  className="w-full h-10 border border-waline rounded-[6px] px-2 mt-1.5 text-[14px] bg-white outline-none focus:border-brand"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[13px] font-medium">Favourite</label>
                <button
                  type="button"
                  onClick={handleFavorite}
                  className="mt-1.5 h-10 px-3 rounded-[6px] border border-waline bg-white flex items-center gap-1.5 text-[14px] font-medium hover:bg-[#F0F2F5]"
                >
                  <i className={`text-[17px] ${favorite ? "ri-heart-2-fill text-[#E8A100]" : "ri-heart-2-line text-wasub"}`}></i>
                  Favourite
                </button>
              </div>
            </div>

            <label className="block text-[13px] font-medium mt-4">Message</label>
            <div className="relative border border-waline rounded-[8px] mt-1.5 focus-within:border-brand transition-colors flex-1 flex flex-col min-h-[180px] min-w-0">
              <div className="flex items-center gap-0.5 px-1.5 py-1 border-b border-waline">
                <button type="button" onClick={() => wrap("*")} aria-label="Bold" className={`${toolBtn} text-[14px] font-bold`}>B</button>
                <button type="button" onClick={() => wrap("_")} aria-label="Italic" className={`${toolBtn} text-[14px] italic`}>I</button>
                <button type="button" onClick={() => wrap("~")} aria-label="Strikethrough" className={`${toolBtn} text-[15px]`}><i className="ri-strikethrough"></i></button>
                <button type="button" onClick={() => wrap("```")} aria-label="Monospace" className={`${toolBtn} text-[15px]`}><i className="ri-code-line"></i></button>
                <span className="w-px h-4 bg-waline mx-1"></span>
                <div className="relative">
                  <button
                    type="button"
                    aria-label="Insert emoji"
                    onClick={() => setPop(pop === "emoji" ? null : "emoji")}
                    className={`${toolBtn} text-[16px]`}
                  >
                    <i className="ri-emotion-line"></i>
                  </button>
                  {pop === "emoji" && (
                    <div className="absolute left-0 top-[36px] w-[264px] bg-white border border-waline rounded-[6px] shadow-[0_6px_24px_rgba(11,20,26,0.14)] p-2 z-40 grid grid-cols-8 gap-0.5">
                      {EMOJIS.map((e) => (
                        <button
                          key={e}
                          type="button"
                          onClick={() => { insertText(e); setPop(null); }}
                          className="w-8 h-8 rounded-[4px] flex items-center justify-center text-[17px] hover:bg-[#F0F2F5]"
                        >
                          {e}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              <textarea
                ref={bodyRef}
                value={body}
                onChange={(e) => { setBody(e.target.value); setDirty(true); }}
                placeholder="Type your message..."
                maxLength={1000}
                className="flex-1 w-full resize-none px-3 py-2.5 text-[14px] leading-[1.55] outline-none bg-transparent min-h-[140px]"
              />
              <div className="flex items-center justify-end px-3 py-1.5 border-t border-waline">
                <span className="text-[12px] text-wasub">{body.length} / 1000</span>
              </div>
            </div>

            <div className="mt-4">
              <label className="block text-[13px] font-medium">Attachments</label>
              {attachments.length > 0 && (
                <div className="mt-1.5 flex flex-col gap-1.5">
                  {attachments.map((f) => (
                    <div key={f.storageId} className="flex items-center gap-2.5 border border-waline rounded-[6px] px-3 py-2">
                      <i className={`${fileIcon(f.name)} text-[18px] text-wasub`}></i>
                      <span className="flex-1 min-w-0 truncate text-[13px] font-medium">{f.name}</span>
                      <span className="text-[12px] text-wasub">{(f.size / 1024).toFixed(1)} KB</span>
                      <button
                        type="button"
                        aria-label="Remove file"
                        onClick={() => removeAttachment(f.storageId)}
                        className="w-7 h-7 rounded-[4px] flex items-center justify-center text-[15px] text-wasub hover:bg-[#F0F2F5]"
                      >
                        <i className="ri-close-line"></i>
                      </button>
                    </div>
                  ))}
                </div>
              )}
              <input
                ref={fileRef}
                type="file"
                multiple
                className="hidden"
                onChange={(e) => handleFiles(e.target.files)}
              />
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                disabled={uploading}
                className="mt-2 h-9 px-3.5 rounded-[6px] border border-dashed border-waline text-[13px] font-medium flex items-center gap-1.5 hover:bg-[#F0F2F5] disabled:opacity-60"
              >
                <i className="ri-attachment-line text-[16px]"></i>
                {uploading ? "Uploading..." : "Attach File"}
              </button>
            </div>
          </div>
          {template && (
            <p className="text-[12px] text-wasub mt-3 px-1">
              Created {fmtDate(template._creationTime)} • Last edited {fmtTime(template.updatedAt ?? template._creationTime)}
            </p>
          )}
          <div className="h-[56px] lg:hidden shrink-0"></div>
        </div>
      </div>

      {(pop !== null || menuOpen) && (
        <div
          className="fixed inset-0 z-30"
          onClick={() => {
            setPop(null);
            setMenuOpen(false);
          }}
        ></div>
      )}
      <PreviewDrawer
        open={previewOpen}
        name={name}
        body={body}
        attachments={attachments}
        onClose={() => setPreviewOpen(false)}
      />
      {shareOpen && (
        <ShareDialog
          templateId={template?._id}
          body={body}
          attachments={attachments}
          onClose={() => setShareOpen(false)}
        />
      )}
      {confirmDelete && (
        <ConfirmModal
          title="Delete this template?"
          text="It will move to Trash and can be restored within 30 days."
          confirmLabel="Delete"
          onCancel={() => setConfirmDelete(false)}
          onConfirm={() => { setConfirmDelete(false); handleDelete(); }}
        />
      )}
      {discardOpen && (
        <ConfirmModal
          title="Discard changes?"
          text="You have unsaved changes. They will be lost if you leave now."
          confirmLabel="Discard"
          onCancel={() => {
            setDiscardOpen(false);
            pendingAction.current = null;
          }}
          onConfirm={() => {
            setDiscardOpen(false);
            const action = pendingAction.current;
            pendingAction.current = null;
            if (action) action();
          }}
        />
      )}
    </div>
  );
}