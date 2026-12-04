"use client";

import { useState } from "react";
import { useClerk, useUser } from "@clerk/nextjs";
import ConfirmModal from "./ConfirmModal";

export default function SettingsDrawer({
  open,
  onClose,
  onBilling,
  onSupport,
  onAbout,
  onEditProfile,
}: {
  open: boolean;
  onClose: () => void;
  onBilling: () => void;
  onSupport: () => void;
  onAbout: () => void;
  onEditProfile: () => void;
}) {
  const { user } = useUser();
  const { signOut } = useClerk();
  const [logoutConfirm, setLogoutConfirm] = useState(false);

  const displayName = user?.firstName
    ? `${user.firstName}${user.lastName ? ` ${user.lastName}` : ""}`
    : "WhatsMe User";
  const email = user?.primaryEmailAddress?.emailAddress ?? "";
  const mobile = (user?.unsafeMetadata?.mobile as string | undefined) ?? "";
  const initial = (user?.firstName || "W").charAt(0).toUpperCase();

  const rowBtn =
    "w-full flex items-center gap-2.5 px-4 py-2.5 text-left hover:bg-[#F0F2F5] transition-colors";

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
        className={`absolute inset-y-0 left-0 w-[340px] max-w-[92vw] bg-white shadow-[8px_0_28px_rgba(11,20,26,0.16)] flex flex-col transition-transform duration-[250ms] ease-out ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <header className="h-[52px] shrink-0 flex items-center gap-2 px-3.5 border-b border-waline">
          <p className="text-[15px] font-medium flex-1">Settings</p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close settings"
            className="w-9 h-9 rounded-[6px] flex items-center justify-center text-[19px] text-wasub hover:bg-[#F0F2F5]"
          >
            <i className="ri-close-line"></i>
          </button>
        </header>

        <div className="flex-1 overflow-y-auto">
          <div className="flex flex-col items-center text-center px-5 pt-5 pb-4 border-b border-waline">
            {user?.imageUrl ? (
              <img src={user.imageUrl} alt="" className="w-14 h-14 rounded-full object-cover" />
            ) : (
              <span className="w-14 h-14 rounded-full bg-wadeep text-white flex items-center justify-center text-[22px] font-medium">
                {initial}
              </span>
            )}
            <p className="text-[15px] font-medium mt-2.5">{displayName}</p>
            <p className="text-[13px] text-wasub mt-0.5">{mobile || email}</p>
            <span className="mt-2 text-[12px] font-medium bg-brandtint rounded-[4px] px-2 py-0.5">
              Beta Version
            </span>
          </div>

          <div className="py-1.5">
            <button type="button" onClick={onEditProfile} className={rowBtn}>
              <i className="ri-edit-line text-[19px] text-wasub"></i>
              <span className="flex-1 min-w-0">
                <span className="block text-[14px] font-medium leading-[1.35]">Edit Profile</span>
                <span className="block text-[12px] text-wasub leading-[1.35]">
                  Name, photo and contact details
                </span>
              </span>
              <i className="ri-arrow-right-s-line text-[18px] text-wasub"></i>
            </button>
            <button type="button" onClick={onBilling} className={rowBtn}>
              <i className="ri-bank-card-line text-[19px] text-wasub"></i>
              <span className="flex-1 min-w-0">
                <span className="block text-[14px] font-medium leading-[1.35]">Plans & Billing</span>
                <span className="block text-[12px] text-wasub leading-[1.35]">Free during beta</span>
              </span>
              <i className="ri-arrow-right-s-line text-[18px] text-wasub"></i>
            </button>
            <button type="button" onClick={onSupport} className={rowBtn}>
              <i className="ri-question-line text-[19px] text-wasub"></i>
              <span className="flex-1 min-w-0">
                <span className="block text-[14px] font-medium leading-[1.35]">Support Centre</span>
                <span className="block text-[12px] text-wasub leading-[1.35]">
                  help@maviimedia.com
                </span>
              </span>
              <i className="ri-arrow-right-s-line text-[18px] text-wasub"></i>
            </button>
            <button type="button" onClick={onAbout} className={rowBtn}>
              <i className="ri-information-line text-[19px] text-wasub"></i>
              <span className="flex-1 min-w-0">
                <span className="block text-[14px] font-medium leading-[1.35]">About WhatsMe</span>
                <span className="block text-[12px] text-wasub leading-[1.35]">
                  WhatsApp template manager
                </span>
              </span>
              <i className="ri-arrow-right-s-line text-[18px] text-wasub"></i>
            </button>
            <button
              type="button"
              onClick={() => setLogoutConfirm(true)}
              className={rowBtn}
            >
              <i className="ri-logout-box-line text-[19px] text-danger"></i>
              <span className="flex-1 min-w-0">
                <span className="block text-[14px] font-medium leading-[1.35] text-danger">
                  Log Out
                </span>
                <span className="block text-[12px] text-wasub leading-[1.35]">
                  Sign out of this browser
                </span>
              </span>
            </button>
          </div>
        </div>

        <p className="shrink-0 text-center text-[12px] text-wasub py-3 border-t border-waline">
          WhatsMe v1.0
        </p>
      </aside>
      {logoutConfirm && (
        <ConfirmModal
          title="Log out of WhatsMe?"
          text="You can log back in anytime with your account."
          confirmLabel="Log Out"
          onCancel={() => setLogoutConfirm(false)}
          onConfirm={() => signOut({ redirectUrl: "/" })}
        />
      )}
    </div>
  );
}
