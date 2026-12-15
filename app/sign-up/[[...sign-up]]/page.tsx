import { Suspense } from "react";
import { SignUp } from "@clerk/nextjs";
import AuthShell from "@/components/AuthShell";

export const metadata = {
  title: "WhatsMe — Create Account",
  robots: { index: false, follow: false },
};

export default function SignUpPage() {
  return (
    <AuthShell>
      <Suspense fallback={null}>
        <SignUp
          routing="path"
          path="/sign-up"
          signInUrl="/auth"
          forceRedirectUrl="/app/welcome"
        />
      </Suspense>
    </AuthShell>
  );
}