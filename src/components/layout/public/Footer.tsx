import Link from "next/link";
import Logo from "@/assets/svg/Logo";

const footerLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/#services" },
  { name: "About", href: "/about-us" },
  { name: "Contact", href: "/#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#0b1b2b] text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] md:py-16 lg:px-8">
        <div className="max-w-sm">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400"
          >
            <Logo />
            <span className="text-lg font-bold tracking-tight text-white">
              FieldPro<span className="text-sky-300">BD</span>
            </span>
          </Link>
          <p className="mt-4 text-sm leading-6 text-slate-400">
            A clearer way to find services, request bookings, and coordinate
            field work.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-white">Explore</h2>
          <ul className="mt-4 space-y-3">
            {footerLinks.map((link) => (
              <li key={link.name}>
                <Link
                  className="text-sm text-slate-400 transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
                  href={link.href}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-white">Get started</h2>
          <ul className="mt-4 space-y-3">
            <li>
              <Link
                className="text-sm text-slate-400 transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
                href="/login"
              >
                Log in
              </Link>
            </li>
            <li>
              <Link
                className="text-sm text-slate-400 transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
                href="/register"
              >
                Create a customer account
              </Link>
            </li>
            <li>
              <Link
                className="text-sm text-slate-400 transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
                href="/apply"
              >
                Join as a technician
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-slate-500 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <span>© {new Date().getFullYear()} FieldProBD. All rights reserved.</span>
          <span>Service coordination, made clearer.</span>
        </div>
      </div>
    </footer>
  );
}
