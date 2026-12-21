import Logo from "@/assets/svg/Logo";
import { RegisterCustomerForm } from "@/components/form/register-customer-form";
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
            <RegisterCustomerForm />
          </div>
        </div>
      </div>
      <AuthVisualPanel
        heading="Your Trusted Home Service Partner"
        description="Create your customer account and book reliable professionals with confidence."
        imageSrc="/images/auth/register-illustration.svg"
        imageAlt="A customer and technician completing a home maintenance service"
      />
    </div>
  );
}
