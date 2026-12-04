"use client";

import { useEffect, useRef, useState } from "react";
import { useUser } from "@clerk/nextjs";
import { useToast } from "./Toast";

export default function ProfileDrawer({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { user } = useUser();
  const toast = useToast();
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [saving, setSaving] = useState(false);
  const imgRef = useRef<HTMLInputElement>(null);

  const email = user?.primaryEmailAddress?.emailAddress ?? "";
  const initial = (user?.firstName || "W").charAt(0).toUpperCase();

  useEffect(() => {
    if (open && user) {
      setFullName(
        `${user.firstName ?? ""}${user.lastName ? ` ${user.lastName}` : ""}`.trim()
      );
      setMobile((user.unsafeMetadata?.mobile as string | undefined) ?? "");
    }
  }, [open, user]);

  async function changeImage(file: File | null) {
    if (!user || !file) return;
    await user.setProfileImage({ file });
    toast("Profile updated");
  }

  async function handleSave() {
    if (!user) return;
    const name = fullName.trim();
    if (!name) {
      toast("Name is required");
      return;
    }
    setSaving(true);
    try {
      const parts = name.split(/\s+/);
      const firstName = parts[0] ?? "";
      const lastName = parts.slice(1).join(" ");
      await user.update({
        firstName,
        lastName,
        unsafeMetadata: { ...user.unsafeMetadata, mobile: mobile.trim() },
      });
      toast("Profile updated");
      onClose();
    } finally {
      setSaving(false);
    }
  }

  const inputCls =
    "w-full h-10 px-3 rounded-[6px] border border-waline outline-none focus:border-brand text-[14px] bg-white disabled:bg-wapanel disabled:text-wasub";

  return (
    <div
      className={`fixed inset-0 z-[60] ${open ? "" : "pointer-events-none"}`}
      aria-hidden={!open}
    >
      <div
        className={`absolute inset-0 bg-black/30 transition-opacity duration-[250ms] ${
          open ? "opacity-100" : "opacity-0"
        }`}
        onClick={onClose}
      ></div>
      <aside
        className={`absolute inset-y-0 right-0 w-[340px] max-w-[92vw] bg-white shadow-[-8px_0_28px_rgba(11,20,26,0.16)] flex flex-col transition-transform duration-[250ms] ease-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <header className="h-[52px] shrink-0 flex items-center gap-2 px-3.5 border-b border-waline">
          <p className="text-[15px] font-medium flex-1">Edit Profile</p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close edit profile"
            className="w-9 h-9 rounded-[6px] flex items-center justify-center text-[19px] text-wasub hover:bg-[#F0F2F5]"
          >
            <i className="ri-close-line"></i>
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-4 py-4">
          <div className="flex flex-col items-center text-center">
            {user?.imageUrl ? (
              <img src={user.imageUrl} alt="" className="w-[72px] h-[72px] rounded-full object-cover" />
            ) : (
              <span className="w-[72px] h-[72px] rounded-full bg-wadeep text-white flex items-center justify-center text-[28px] font-medium">
                {initial}
              </span>
            )}
            <button
              type="button"
              onClick={() => imgRef.current?.click()}
              className="mt-2.5 text-[14px] font-medium text-branddark"
            >
              Change photo
            </button>
            <input
              ref={imgRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => changeImage(e.target.files?.[0] ?? null)}
            />
          </div>

          <div className="flex flex-col gap-3 mt-5">
            <div>
              <label className="block text-[13px] font-medium text-wasub mb-1">Full name</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Your name"
                className={inputCls}
              />
            </div>
            <div>
              <label className="block text-[13px] font-medium text-wasub mb-1">Mobile number</label>
              <input
                type="tel"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                placeholder="+91"
                className={inputCls}
              />
            </div>
            <div>
              <label className="block text-[13px] font-medium text-wasub mb-1">Email</label>
              <input type="email" value={email} disabled className={inputCls} />
              <p className="text-[12px] text-wasub mt-1">
                Email is managed by your account and cannot be changed here.
              </p>
            </div>
          </div>
        </div>

        <div className="shrink-0 p-3 border-t border-waline">
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="w-full h-10 rounded-[6px] bg-brand text-waink text-[14px] font-medium hover:bg-brandhover transition-colors disabled:opacity-60"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </aside>
    </div>
  );
}
