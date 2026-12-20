import Logo from "@/assets/svg/Logo";
import { RegisterForm } from "@/components/form/register-form";
import AuthVisualPanel from "@/components/form/auth-visual-panel";
import Link from "next/link";

export default function RegisterPage() {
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
            <RegisterForm />
          </div>
        </div>
      </div>
      <AuthVisualPanel
        heading="Join the FieldProBD Community"
        description="Create your account and experience a smarter way to manage home services."
        imageSrc="/images/auth/register-illustration.svg"
        imageAlt="A confident technician maintaining a kitchen while connected to a community of service professionals"
      />
    </div>
  );
}
