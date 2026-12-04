"use client";

import { useRef, useState } from "react";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import type { Id } from "@/convex/_generated/dataModel";
import Rail, { type Section } from "./Rail";
import TemplateList from "./TemplateList";
import TemplateEditor from "./TemplateEditor";
import SupportSection from "./SupportSection";
import BillingSection from "./BillingSection";
import TrashSection from "./TrashSection";
import SettingsDrawer from "./SettingsDrawer";
import ProfileDrawer from "./ProfileDrawer";
import ToastProvider from "./Toast";

export default function AppShell() {
  const [section, setSection] = useState<Section>("templates");
  const [listOpen, setListOpen] = useState(true);
  const [selectedId, setSelectedId] = useState<Id<"templates"> | null>(null);
  const [creating, setCreating] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const editorGuardRef = useRef<((action: () => void) => void) | null>(null);

  const templates = useQuery(api.templates.list, {});
  const trashed = useQuery(api.templates.list, { trash: true });

  const inListSection = section === "templates" || section === "favourites";
  const selected = templates?.find((t) => t._id === selectedId) ?? null;
  const showEditor = creating || selected !== null;

  function guarded(action: () => void) {
    if (editorGuardRef.current) editorGuardRef.current(action);
    else action();
  }

  function goSection(s: Section) {
    guarded(() => {
      setSection(s);
      setListOpen(true);
      setCreating(false);
      setSelectedId(null);
    });
  }

  function handleSection(s: Section) {
    if (s === "templates" && section === "templates") {
      setListOpen(!listOpen);
      return;
    }
    goSection(s);
  }

  function handleNew() {
    guarded(() => {
      setSection("templates");
      setListOpen(true);
      setSelectedId(null);
      setCreating(true);
    });
  }

  const mobileNavBtn = (active: boolean) =>
    `flex-1 flex flex-col items-center justify-center gap-0.5 text-[10px] font-medium ${
      active ? "text-[#008069]" : "text-wasub"
    }`;

  return (
  <ToastProvider>
  <div className="flex h-[100dvh] w-full overflow-hidden bg-wabg text-waink font-manrope">
      <Rail section={section} onSection={handleSection} onSettings={() => setSettingsOpen(true)} />

      {inListSection && (
        <div className={showEditor ? "hidden lg:flex" : "flex flex-1 lg:flex-none min-w-0"}>
          <TemplateList
            mode={section === "favourites" ? "favourites" : "templates"}
            templates={templates}
            selectedId={selectedId}
            onSelect={(id) => guarded(() => { setSelectedId(id as Id<"templates">); setCreating(false); })}
            onNew={handleNew}
            collapsed={!listOpen}
          />
        </div>
      )}

      <main
        className={`flex-1 min-w-0 flex-col min-h-0 ${
          showEditor || !inListSection ? "flex" : "hidden lg:flex"
        }`}
      >
        {section === "trash" ? (
          <div className="flex-1 min-h-0 flex flex-col animate-editor-in">
            <TrashSection templates={trashed} onBack={() => goSection("templates")} />
          </div>
        ) : section === "support" ? (
          <div className="flex-1 min-h-0 flex flex-col animate-editor-in">
            <SupportSection />
            <div className="h-[56px] lg:hidden shrink-0"></div>
          </div>
        ) : section === "billing" ? (
          <div className="flex-1 min-h-0 flex flex-col animate-editor-in">
            <BillingSection />
            <div className="h-[56px] lg:hidden shrink-0"></div>
          </div>
        ) : showEditor ? (
          <TemplateEditor
            guardRef={editorGuardRef}
            key={creating ? "new" : selectedId ?? "none"}
            template={creating ? null : selected}
            onSaved={(id) => { setCreating(false); setSelectedId(id); }}
            onClose={() => { setCreating(false); setSelectedId(null); }}
          />
        ) : (
          <div className="flex-1 min-h-0 flex flex-col items-center justify-center text-center px-6 pb-16 lg:pb-0">
            <span className="w-[72px] h-[72px] rounded-full bg-white border border-waline flex items-center justify-center">
              <img src="/assets/logo.svg" alt="WhatsMe" className="h-10 w-10 object-contain" />
            </span>
            <h2 className="text-[24px] font-medium mt-4">WhatsMe</h2>
            <p className="text-[14px] text-wasub leading-[1.55] mt-1.5 max-w-[380px]">
              Save & share whatsapp template, in one click
            </p>
            <button
              type="button"
              onClick={handleNew}
              className="mt-4 h-10 px-4 rounded-[6px] bg-brand text-waink text-[14px] font-medium flex items-center gap-1.5 hover:bg-brandhover transition-colors"
            >
              <i className="ri-add-line text-[17px]"></i>New Template
            </button>
            <p className="text-[12px] text-wasub mt-6 flex items-center gap-1.5">
              <i className="ri-rotate-lock-line text-[14px]"></i>End-to-end encrypted
            </p>
          </div>
        )}
      </main>

      <nav className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-white border-t border-waline h-[56px] flex">
        <button type="button" onClick={() => goSection("templates")} className={mobileNavBtn(section === "templates")}>
          <i className="ri-chat-smile-ai-line text-[21px]"></i>Templates
        </button>
        <button type="button" onClick={() => goSection("favourites")} className={mobileNavBtn(section === "favourites")}>
          <i className="ri-shield-star-line text-[21px]"></i>Favourites
        </button>
        <button type="button" onClick={() => goSection("trash")} className={mobileNavBtn(section === "trash")}>
          <i className="ri-file-shred-line text-[21px]"></i>Trash
        </button>
        <button type="button" onClick={() => setSettingsOpen(true)} className={mobileNavBtn(false)}>
          <i className="ri-user-settings-line text-[21px]"></i>Settings
        </button>
      </nav>

      <SettingsDrawer
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        onBilling={() => { setSettingsOpen(false); goSection("billing"); }}
        onSupport={() => { setSettingsOpen(false); goSection("support"); }}
        onAbout={() => { setSettingsOpen(false); setAboutOpen(true); }}
        onEditProfile={() => setProfileOpen(true)}
      />
      <ProfileDrawer open={profileOpen} onClose={() => setProfileOpen(false)} />
      {aboutOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/40" onClick={() => setAboutOpen(false)}></div>
          <div className="relative bg-white rounded-[8px] w-full max-w-[360px] shadow-[0_12px_40px_rgba(11,20,26,0.22)] p-5 text-center">
            <img src="/assets/logo.svg" alt="WhatsMe" className="h-12 w-12 object-contain mx-auto" />
            <p className="text-[17px] font-medium mt-3">WhatsMe</p>
            <span className="inline-block mt-1.5 text-[12px] font-medium bg-brandtint rounded-[4px] px-2 py-0.5">
              Beta Version
            </span>
            <p className="text-[14px] text-wasub leading-[1.55] mt-3">
              Save & share whatsapp template, in one click
            </p>
            <p className="text-[12px] text-wasub mt-3">WhatsMe v1.0 • Managed by Maviimedia</p>
            <button
              type="button"
              onClick={() => setAboutOpen(false)}
              className="mt-4 h-9 px-5 rounded-[6px] bg-brand text-waink text-[14px] font-medium hover:bg-brandhover transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  </ToastProvider>
  );
}