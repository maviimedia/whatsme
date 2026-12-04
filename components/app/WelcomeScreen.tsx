"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@clerk/nextjs";
import { useConvexAuth, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";

export default function WelcomeScreen() {
  const router = useRouter();
  const { user } = useUser();
  const { isAuthenticated } = useConvexAuth();
  const seedExamples = useMutation(api.templates.seedExamples);
  const started = useRef(false);
  const [fill, setFill] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setFill(true), 60);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!isAuthenticated || started.current) return;
    started.current = true;
    const minWait = new Promise((resolve) => setTimeout(resolve, 1900));
    const seed = seedExamples({}).catch(() => undefined);
    Promise.all([seed, minWait]).then(() => router.replace("/app"));
    const cap = setTimeout(() => router.replace("/app"), 5000);
    return () => clearTimeout(cap);
  }, [isAuthenticated, seedExamples, router]);

  const isNew = user?.createdAt
    ? Date.now() - user.createdAt.getTime() < 10 * 60 * 1000
    : false;
    const heading = isNew
    ? "Thank you for joining WhatsMe"
    : `Welcome back${user?.firstName ? `, ${user.firstName}` : ""}`;

  return (
    <div className="min-h-dvh bg-white flex flex-col items-center justify-center px-6">
      <img src="/assets/logo.svg" alt="WhatsMe" className="h-16 w-16 object-contain" />
      <div className="w-[220px] h-[5px] bg-wapanel rounded-full mt-6 overflow-hidden">
        <div
          className={`h-full bg-brand rounded-full transition-all duration-[1900ms] ease-out ${
            fill ? "w-full" : "w-0"
          }`}
        ></div>
      </div>
      <p className="text-[12px] text-wasub mt-6 flex items-center gap-1.5">
        <i className="ri-lock-line text-[14px]"></i>End-to-end encrypted
      </p>
    </div>
  );
}
