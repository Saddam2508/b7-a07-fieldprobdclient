"use client";

import { ArrowUpRight, Clock3, MapPin, Wrench } from "lucide-react";
import Link from "next/link";
import { useGetMe } from "@/hooks";
import type { UserRole } from "@/types";
import type { PublicService } from "@/api";

const dashboardRoutes: Record<UserRole, string> = {
  ADMIN: "/dashboard/admin",
  SUPER_ADMIN: "/dashboard/admin",
  TECHNICIAN: "/dashboard/technician",
  CUSTOMER: "/dashboard/customer",
};

const priceFormatter = new Intl.NumberFormat("en-BD", {
  maximumFractionDigits: 2,
});

export default function FeaturedServiceCards({
  services,
}: {
  services: PublicService[];
}) {
  const { data } = useGetMe();
  const user = data?.data.profile;
  const bookingHref =
    user?.role === "CUSTOMER"
      ? "/dashboard/customer/services"
      : user
        ? dashboardRoutes[user.role]
        : "/login";
  const bookingLabel =
    user?.role === "CUSTOMER"
      ? "Book this service"
      : user
        ? "Open your workspace"
        : "Sign in to book";

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((service) => (
        <article
          key={service.id}
          className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_8px_28px_-20px_rgba(15,35,55,0.35)] transition duration-200 hover:-translate-y-1 hover:border-sky-200 hover:shadow-[0_18px_42px_-24px_rgba(15,35,55,0.35)]"
        >
          <div className="mb-5 flex items-start justify-between gap-4">
            <div className="flex size-12 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
              <Wrench aria-hidden="true" className="size-5" />
            </div>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
              {service.category.name}
            </span>
          </div>
          <h3 className="text-lg font-semibold text-slate-900">
            {service.title}
          </h3>
          {service.description && (
            <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">
              {service.description}
            </p>
          )}
          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-500">
            {service.duration !== null && (
              <span className="inline-flex items-center gap-1.5">
                <Clock3 aria-hidden="true" className="size-3.5" />
                {service.duration} min
              </span>
            )}
            {service.technician.location && (
              <span className="inline-flex items-center gap-1.5">
                <MapPin aria-hidden="true" className="size-3.5" />
                {service.technician.location}
              </span>
            )}
          </div>
          <div className="mt-auto flex items-end justify-between gap-3 border-t border-slate-100 pt-5">
            <p className="text-lg font-bold text-slate-900">
              ৳{priceFormatter.format(service.price)}
            </p>
            <Link
              href={bookingHref}
              className="inline-flex items-center gap-1 text-sm font-semibold text-sky-800 transition group-hover:text-sky-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-700"
            >
              {bookingLabel}
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
