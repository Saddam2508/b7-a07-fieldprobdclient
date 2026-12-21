import Logo from "@/assets/svg/Logo";
import AuthVisualPanel from "@/components/form/auth-visual-panel";
import ForgotPasswordForm from "@/components/form/forgot-password-form";
import Link from "next/link";

export default function ForgotPasswordPage() {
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
            <ForgotPasswordForm />
          </div>
        </div>
      </div>
      <AuthVisualPanel
        heading="Secure account recovery"
        description="Receive a verification code and safely restore access to your FieldProBD account."
        imageSrc="/images/auth/login-illustration.svg"
        imageAlt="A trusted technician helping a customer in a secure home-service environment"
      />
    </div>
  );
}
