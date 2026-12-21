import Logo from "@/assets/svg/Logo";
import VerifyAccountForm from "@/components/form/verify-account-form";
import AuthVisualPanel from "@/components/form/auth-visual-panel";
import Link from "next/link";
import { Suspense } from "react";

export default function VerifyAccountPage() {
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
              <VerifyAccountForm mode="customer" />
            </Suspense>
          </div>
        </div>
      </div>
      <AuthVisualPanel
        heading="Your Trusted Home Service Partner"
        description="Verify your account and start booking reliable professionals."
        imageSrc="/images/auth/register-illustration.svg"
        imageAlt="A customer and technician completing a home service"
      />
    </div>
  );
}
