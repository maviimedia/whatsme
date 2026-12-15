import { Suspense } from "react";
import { SignIn } from "@clerk/nextjs";
import AuthShell from "@/components/AuthShell";

export const metadata = {
  title: "WhatsMe — Sign In",
  robots: { index: false, follow: false },
};

export default function SignInPage() {
  return (
    <AuthShell>
      <Suspense fallback={null}>
        <SignIn
          routing="path"
          path="/auth"
          signUpUrl="/sign-up"
          forceRedirectUrl="/app/welcome"
        />
      </Suspense>
    </AuthShell>
  );
}