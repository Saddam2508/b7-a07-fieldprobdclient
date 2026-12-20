import {
  ArrowRight,
  BadgeCheck,
  CalendarCheck2,
  Check,
  ClipboardCheck,
  CreditCard,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import FeaturedServicesSection from "@/components/layout/public/marketing/featured-services-section";
import HeroIllustration from "@/components/layout/public/marketing/hero-illustration";
import SectionHeading from "@/components/layout/public/marketing/section-heading";
import ServicesLoading from "@/components/layout/public/marketing/services-loading";

export const metadata: Metadata = {
  title: "FieldProBD - Reliable Field Service Management Platform",
  description:
    "Find reviewed service professionals, request a booking, and keep your service work organized with FieldProBD.",
  openGraph: {
    title: "FieldProBD - Reliable Field Service Management Platform",
    description:
      "Find reviewed service professionals, request a booking, and keep your service work organized with FieldProBD.",
    type: "website",
  },
};

const highlights = [
  {
    icon: ClipboardCheck,
    title: "Booking made clearer",
    description:
      "Browse service details and request an available time in a few steps.",
  },
  {
    icon: BadgeCheck,
    title: "Credential review",
    description:
      "Technicians submit credentials for review before service publishing is enabled.",
  },
  {
    icon: CreditCard,
    title: "Online payment",
    description:
      "Manage eligible booking payments through the platform's online payment flow.",
  },
  {
    icon: CalendarCheck2,
    title: "Work stays organized",
    description:
      "Keep booking status and service activity together in your workspace.",
  },
];

const steps = [
  {
    number: "01",
    title: "Choose a service",
    description:
      "Explore current listings, service information, and the published price.",
    icon: Wrench,
  },
  {
    number: "02",
    title: "Request a booking",
    description:
      "Select an available time and send your service request through your account.",
    icon: CalendarCheck2,
  },
  {
    number: "03",
    title: "Follow the progress",
    description:
      "Check booking updates and handle payment through your customer workspace.",
    icon: ClipboardCheck,
  },
];

const reasons = [
  {
    icon: ShieldCheck,
    title: "Reviewed technician credentials",
    description:
      "Credential applications go through an admin review before technicians can publish services.",
  },
  {
    icon: CalendarCheck2,
    title: "Booking availability",
    description:
      "Request a service using the technician's available appointment times.",
  },
  {
    icon: CreditCard,
    title: "Convenient payment flow",
    description:
      "Eligible bookings can continue through the platform's Stripe payment process.",
  },
];

const customerBenefits = [
  "Discover published services and see their listed prices.",
  "Request a booking using available appointment times.",
  "Review past bookings, progress, and payment activity from your account.",
];

export default function HomePage() {
  return (
    <>
      <section className="overflow-hidden bg-[#f5f8fb]">
        <div className="mx-auto max-w-7xl px-4 pb-14 pt-10 sm:px-6 sm:pb-20 sm:pt-14 lg:px-8 lg:pb-24 lg:pt-16">
          <div className="relative isolate overflow-hidden rounded-[2rem] bg-[#0b1b2b] px-5 py-10 shadow-[0_32px_80px_-40px_rgba(9,27,43,0.65)] sm:px-9 sm:py-12 lg:px-14 lg:py-14">
            <div
              aria-hidden="true"
              className="absolute -right-20 -top-32 size-[26rem] rounded-full bg-sky-500/15 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-40 left-1/3 size-[24rem] rounded-full bg-blue-500/10 blur-3xl"
            />
            <div className="relative grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-sky-300/20 bg-sky-300/10 px-3.5 py-2 text-xs font-semibold tracking-wide text-sky-100 sm:text-sm">
                  <span className="size-1.5 rounded-full bg-sky-300" />
                  Service booking, made straightforward
                </div>
                <h1 className="mt-6 text-[2.4rem] leading-[1.1] font-semibold tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
                  Reliable home &amp; field services,{" "}
                  <span className="text-sky-300">just a click away.</span>
                </h1>
                <p className="mt-5 max-w-xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
                  Find skilled professionals, request trusted services, and
                  manage every job with FieldProBD.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href="#services"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-sky-300 px-5 py-3 text-sm font-bold text-[#0b1b2b] shadow-lg shadow-sky-950/20 transition hover:bg-sky-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    Explore services
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                  <Link
                    href="/apply"
                    className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:border-white/40 hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    Become a technician
                  </Link>
                </div>
                <div className="mt-9 flex flex-wrap gap-x-5 gap-y-3 text-xs font-medium text-slate-300 sm:text-sm">
                  <span className="inline-flex items-center gap-2">
                    <ShieldCheck
                      aria-hidden="true"
                      className="size-4 text-sky-300"
                    />
                    Technician credential review
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <CalendarCheck2
                      aria-hidden="true"
                      className="size-4 text-sky-300"
                    />
                    Booking status updates
                  </span>
                </div>
              </div>
              <HeroIllustration />
            </div>
          </div>
        </div>
      </section>

      <section
        aria-label="FieldProBD platform highlights"
        className="border-y border-slate-200 bg-white"
      >
        <div className="mx-auto grid max-w-7xl gap-0 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
          {highlights.map(({ icon: Icon, title, description }, index) => (
            <article
              key={title}
              className={`flex gap-4 py-6 sm:px-4 lg:py-8 ${index > 0 ? "border-t border-slate-100 md:border-t-0 lg:border-l" : ""} ${index === 2 ? "md:border-t md:border-slate-100 lg:border-t-0" : ""}`}
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-800">
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <div>
                <h2 className="text-sm font-semibold text-slate-900">
                  {title}
                </h2>
                <p className="mt-1.5 text-sm leading-6 text-slate-600">
                  {description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Suspense fallback={<ServicesLoading />}>
        <FeaturedServicesSection />
      </Suspense>

      <section className="bg-[#f5f8fb] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="How it works"
            title="A simple path from search to service"
            description="The steps follow FieldProBD’s existing service, availability, booking, and payment flow."
            centered
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {steps.map(({ number, title, description, icon: Icon }) => (
              <article
                key={number}
                className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_8px_28px_-22px_rgba(15,35,55,0.4)]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold tracking-[0.15em] text-sky-700">
                    {number}
                  </span>
                  <span className="flex size-11 items-center justify-center rounded-xl bg-slate-50 text-sky-800">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-semibold text-slate-900">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <SectionHeading
              eyebrow="Why FieldProBD"
              title="Better visibility at every step"
              description="Tools for customers and technicians to coordinate real service work, with credential review and booking records built into the platform."
            />
            <div className="grid gap-4 sm:grid-cols-3">
              {reasons.map(({ icon: Icon, title, description }) => (
                <article
                  key={title}
                  className="rounded-2xl border border-slate-200 bg-white p-5"
                >
                  <span className="flex size-10 items-center justify-center rounded-xl bg-sky-50 text-sky-800">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <h3 className="mt-4 text-sm font-semibold text-slate-900">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#eaf4fb] py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-[0.85fr_1.15fr] md:items-center lg:px-8">
          <div className="max-w-lg">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-sky-800">
              For skilled professionals
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Grow your service work with FieldProBD
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-700">
              Create a technician account, submit your credentials for review,
              then manage eligible services and job requests from your
              workspace.
            </p>
            <Link
              href="/apply"
              className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#0b1b2b] px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-800"
            >
              Join as a technician
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
            <p className="mt-3 text-xs leading-5 text-slate-600">
              Technician publishing access follows credential approval.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-sky-100 bg-white p-5 shadow-sm">
              <span className="flex size-11 items-center justify-center rounded-xl bg-sky-50 text-sky-800">
                <ClipboardCheck aria-hidden="true" className="size-5" />
              </span>
              <h3 className="mt-4 font-semibold text-slate-900">
                Submit credentials
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Share supporting documents through the technician application
                workflow.
              </p>
            </div>
            <div className="rounded-2xl border border-sky-100 bg-white p-5 shadow-sm sm:translate-y-8">
              <span className="flex size-11 items-center justify-center rounded-xl bg-sky-50 text-sky-800">
                <Wrench aria-hidden="true" className="size-5" />
              </span>
              <h3 className="mt-4 font-semibold text-slate-900">
                Manage your services
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Approved technicians can publish services and manage incoming
                work requests.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-2 md:items-center lg:px-8">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-sky-700">
              For customers
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Keep your service plans in one place
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">
              Find a published service, request a suitable time, and follow the
              booking from your FieldProBD account.
            </p>
            <ul className="mt-7 space-y-4">
              {customerBenefits.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-3 text-sm leading-6 text-slate-700"
                >
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
                    <Check aria-hidden="true" className="size-3.5" />
                  </span>
                  {benefit}
                </li>
              ))}
            </ul>
            <Link
              href="/register"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-sky-800 transition hover:text-sky-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-700"
            >
              Create a customer account
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <div className="rounded-[1.75rem] bg-[#0b1b2b] p-6 text-white shadow-xl shadow-slate-900/10 sm:p-8">
            <div className="flex items-center gap-3 border-b border-white/10 pb-5">
              <span className="flex size-11 items-center justify-center rounded-xl bg-sky-300 text-slate-950">
                <CalendarCheck2 aria-hidden="true" className="size-5" />
              </span>
              <div>
                <p className="text-sm font-semibold">A more organized booking</p>
                <p className="mt-1 text-xs text-slate-400">
                  From request through completion
                </p>
              </div>
            </div>
            <div className="mt-5 space-y-3">
              {[
                { label: "Explore a service", icon: Wrench },
                { label: "Request an available time", icon: CalendarCheck2 },
                { label: "Follow booking updates", icon: ClipboardCheck },
              ].map(({ label, icon: Icon }, index) => (
                <div
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.05] p-3.5"
                  key={label}
                >
                  <span className="flex size-9 items-center justify-center rounded-lg bg-sky-300/10 text-sky-200">
                    <Icon aria-hidden="true" className="size-4" />
                  </span>
                  <span className="flex-1 text-sm font-medium text-slate-200">
                    {label}
                  </span>
                  <span className="flex size-5 items-center justify-center rounded-full border border-sky-300/40 text-[10px] font-semibold text-sky-200">
                    {index + 1}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="scroll-mt-24 bg-[#f5f8fb] px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="mx-auto max-w-5xl overflow-hidden rounded-[1.75rem] bg-[#0b1b2b] px-6 py-10 text-center shadow-xl shadow-slate-900/10 sm:px-10 sm:py-14">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-sky-300">
            Get started
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Ready to get your service done?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-300">
            Explore current listings and request your next service through
            FieldProBD.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="#services"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-sky-300 px-5 py-3 text-sm font-bold text-[#0b1b2b] transition hover:bg-sky-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Browse services
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
            <Link
              href="/register"
              className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Create an account
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
