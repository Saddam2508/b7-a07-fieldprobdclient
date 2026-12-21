import Logo from "@/assets/svg/Logo";
import AuthVisualPanel from "@/components/form/auth-visual-panel";
import ResetPasswordForm from "@/components/form/reset-password-form";
import Link from "next/link";
import { Suspense } from "react";

export default function ResetPasswordPage() {
  return (
    <div className="grid min-h-svh md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
      <div className="flex flex-col gap-4 p-6 sm:p-8 lg:p-10 xl:px-14">
        <div className="flex justify-center gap-2 md:justify-start">
          <Link href="/" className="flex items-center gap-2 font-medium">
            <div className="flex items-center gap-2">
              <Logo />
              <span>FieldProBD</span>
            </div>
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-sm">
            <Suspense fallback={<p>Loading...</p>}>
              <ResetPasswordForm />
            </Suspense>
          </div>
        </div>
      </div>
      <AuthVisualPanel
        heading="Secure account recovery"
        description="Verify the code sent to your email and create a strong new password."
        imageSrc="/images/auth/login-illustration.svg"
        imageAlt="A secure account recovery experience for a FieldProBD customer"
      />
    </div>
  );
}
