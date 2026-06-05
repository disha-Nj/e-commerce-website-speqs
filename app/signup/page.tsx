import { Suspense } from "react";
import { AuthForm } from "@/components/auth/AuthForm";

export const metadata = {
  title: "Sign Up — SPEQS",
  description: "Create your SPEQS account",
};

export default function SignUpPage() {
  return (
    <div className="flex min-h-[80vh] items-center justify-center px-6 py-12">
      <Suspense>
        <AuthForm mode="signup" />
      </Suspense>
    </div>
  );
}
