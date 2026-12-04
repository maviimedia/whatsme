"use client";

import { useUser } from "@clerk/nextjs";

export type Section =
  | "templates"
  | "favourites"
  | "trash"
  | "support"
  | "billing";

const ITEMS: { key: Section; label: string; icon: string }[] = [
  { key: "templates", label: "Templates", icon: "ri-chat-smile-ai-line" },
  { key: "favourites", label: "Favourites", icon: "ri-heart-2-line" },
  { key: "trash", label: "Trash", icon: "ri-file-shred-line" },
  { key: "support", label: "Support", icon: "ri-question-line" },
];

export default function Rail({
  section,
  onSection,
  onSettings,
}: {
  section: Section;
  onSection: (s: Section) => void;
  onSettings: () => void;
}) {
  const { user } = useUser();
  const initial = (user?.firstName || user?.username || "W").charAt(0).toUpperCase();

  return (
    <nav className="w-[60px] shrink-0 bg-wapanel border-r border-waline flex-col items-center py-2 gap-1 hidden lg:flex">
      <img src="/assets/logo.svg" alt="WhatsMe" className="h-9 w-9 object-contain mb-2" />
      {ITEMS.map((item) => (
        <button
          key={item.key}
          type="button"
          aria-label={item.label}
          onClick={() => onSection(item.key)}
          className={`w-10 h-10 rounded-[6px] flex items-center justify-center text-[21px] transition-colors hover:bg-[#F0F2F5] ${
            section === item.key ? "bg-brandtint text-waink" : "text-wasub"
          }`}
        >
          <i className={item.icon}></i>
        </button>
      ))}
      <div className="flex-1"></div>
<a
  href="/assets/user-manual.pdf"
  target="_blank"
  rel="noreferrer"
  aria-label="User Manual"
  className="w-10 h-10 rounded-[6px] flex items-center justify-center text-[21px] text-wasub transition-colors hover:bg-[#F0F2F5]"
>
  <i className="ri-book-open-line"></i>
</a>
      <button type="button" aria-label="Profile" onClick={onSettings} className="mt-1">
        {user?.imageUrl ? (
          <img src={user.imageUrl} alt="" className="w-9 h-9 rounded-full object-cover" />
        ) : (
          <span className="w-9 h-9 rounded-full bg-wadeep text-white flex items-center justify-center text-[13px] font-medium">
            {initial}
          </span>
        )}
      </button>
    </nav>
  );
}