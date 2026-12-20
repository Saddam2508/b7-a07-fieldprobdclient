"use client";

import type { LucideIcon } from "lucide-react";
import {
  Activity,
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  Clock3,
  CreditCard,
  Users,
  Wrench,
} from "lucide-react";
import type { DashboardBooking, DashboardStats } from "@/api";
import { useDashboardBookings, useDashboardStats, useGetMe } from "@/hooks";
import type { UserRole } from "@/types";

interface Metric {
  label: string;
  value: number | string;
  icon: LucideIcon;
  detail: string;
  currency?: boolean;
}

function money(value: number | string) {
  return new Intl.NumberFormat("en-BD", {
    style: "currency",
    currency: "BDT",
    maximumFractionDigits: 0,
  }).format(Number(value) || 0);
}

function metricsFor(role: UserRole, stats?: DashboardStats): Metric[] {
  if (!stats) return [];
  if (role === "ADMIN" || role === "SUPER_ADMIN") {
    const data = stats as Extract<DashboardStats, { users: number }>;
    return [
      {
        label: "Total users",
        value: data.users,
        icon: Users,
        detail: "Registered accounts",
      },
      {
        label: "Technicians",
        value: data.technicians,
        icon: Wrench,
        detail: "Service professionals",
      },
      {
        label: "Bookings",
        value: data.bookings,
        icon: CalendarDays,
        detail: "All time",
      },
      {
        label: "Awaiting action",
        value: data.pendingBookings,
        icon: Clock3,
        detail: "Pending bookings",
      },
      {
        label: "Completed",
        value: data.completedBookings,
        icon: CheckCircle2,
        detail: "Finished jobs",
      },
      {
        label: "Paid revenue",
        value: data.revenue,
        icon: CreditCard,
        detail: `${data.paidPayments} payments`,
        currency: true,
      },
    ];
  }
  if (role === "TECHNICIAN") {
    const data = stats as Extract<DashboardStats, { totalServices: number }>;
    return [
      {
        label: "Services",
        value: data.totalServices,
        icon: Wrench,
        detail: "Active services",
      },
      {
        label: "New requests",
        value: data.pendingRequests,
        icon: Clock3,
        detail: "Need your review",
      },
      {
        label: "Upcoming jobs",
        value: data.upcomingJobs,
        icon: CalendarDays,
        detail: "Accepted and scheduled",
      },
      {
        label: "Completed jobs",
        value: data.completedJobs,
        icon: CheckCircle2,
        detail: "Finished jobs",
      },
      {
        label: "Total earnings",
        value: data.totalEarnings,
        icon: CreditCard,
        detail: "From paid bookings",
        currency: true,
      },
    ];
  }
  const data = stats as Extract<DashboardStats, { totalBookings: number }>;
  return [
    {
      label: "My bookings",
      value: data.totalBookings,
      icon: CalendarDays,
      detail: "All time",
    },
    {
      label: "Pending",
      value: data.pendingBookings,
      icon: Clock3,
      detail: "Awaiting confirmation",
    },
    {
      label: "Upcoming",
      value: data.upcomingBookings,
      icon: BriefcaseBusiness,
      detail: "Accepted appointments",
    },
    {
      label: "Completed",
      value: data.completedBookings,
      icon: CheckCircle2,
      detail: "Finished services",
    },
    {
      label: "Total spent",
      value: data.totalSpent,
      icon: CreditCard,
      detail: "Paid bookings",
      currency: true,
    },
  ];
}

const roleLabels: Record<UserRole, string> = {
  ADMIN: "Admin",
  SUPER_ADMIN: "Admin",
  TECHNICIAN: "Technician",
  CUSTOMER: "Customer",
};

function formatDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Date unavailable";
  return new Intl.DateTimeFormat("en-BD", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

function statusStyle(status: string) {
  switch (status) {
    case "COMPLETED":
      return "bg-emerald-100 text-emerald-800";
    case "ACCEPTED":
    case "IN_PROGRESS":
      return "bg-blue-100 text-blue-800";
    case "DECLINED":
    case "CANCELLED":
      return "bg-rose-100 text-rose-800";
    default:
      return "bg-amber-100 text-amber-800";
  }
}

function BookingList({
  bookings,
  role,
}: {
  bookings: DashboardBooking[];
  role: UserRole;
}) {
  if (!bookings.length) {
    return (
      <div className="rounded-xl border border-dashed p-8 text-center">
        <CalendarDays className="mx-auto mb-3 size-8 text-muted-foreground" />
        <p className="font-medium">No bookings to show yet</p>
        <p className="mt-1 text-sm text-muted-foreground">
          {role === "CUSTOMER"
            ? "Your service bookings will appear here."
            : "New service activity will appear here."}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {bookings.map((booking) => (
        <article
          key={booking.id}
          className="flex flex-col gap-3 rounded-xl border bg-background p-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex min-w-0 items-start gap-3">
            <div className="rounded-lg bg-primary/10 p-2 text-primary">
              <Wrench className="size-4" />
            </div>
            <div className="min-w-0">
              <h3 className="truncate font-medium">
                {booking.service?.title || "Service booking"}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {formatDate(booking.scheduledAt)}
              </p>
              {(role === "ADMIN" || role === "SUPER_ADMIN") && (
                <p className="mt-1 text-xs text-muted-foreground">
                  Customer: {booking.customer?.name || "Customer"}
                </p>
              )}
            </div>
          </div>
          <span
            className={`w-fit rounded-full px-2.5 py-1 text-xs font-medium ${statusStyle(booking.status)}`}
          >
            {booking.status.replaceAll("_", " ")}
          </span>
        </article>
      ))}
    </div>
  );
}

export default function DashboardOverview({
  userRole: role,
}: {
  userRole: UserRole;
}) {
  const { data: userResponse } = useGetMe();
  const {
    data: statsResponse,
    isPending: statsPending,
    isError: statsError,
  } = useDashboardStats(role);
  const {
    data: bookingsResponse,
    isPending: bookingsPending,
    isError: bookingsError,
  } = useDashboardBookings(role);
  const user = userResponse?.data.profile;
  const metrics = metricsFor(role, statsResponse?.data.stats);

  return (
    <div className="space-y-7">
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium text-primary">
            {roleLabels[role]} dashboard
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
            Welcome back{user?.name ? `, ${user.name.split(" ")[0]}` : ""}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Here is what is happening with your FieldProBD account.
          </p>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Activity className="size-4" /> Live account overview
        </div>
      </section>

      {statsError && (
        <div
          role="alert"
          className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive"
        >
          Dashboard data could not be loaded. Please refresh and try again.
        </div>
      )}

      <section
        aria-label="Dashboard summary"
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
      >
        {statsPending
          ? (role === "ADMIN" || role === "SUPER_ADMIN"
              ? [
                  "users",
                  "technicians",
                  "bookings",
                  "pending",
                  "completed",
                  "revenue",
                ]
              : ["services", "requests", "upcoming", "completed", "earnings"]
            ).map((key) => (
              <div
                key={key}
                className="h-32 animate-pulse rounded-2xl bg-muted"
              />
            ))
          : metrics.map((metric) => {
              const Icon = metric.icon;
              return (
                <article
                  key={metric.label}
                  className="rounded-2xl border bg-background p-5 shadow-sm"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">
                        {metric.label}
                      </p>
                      <p className="mt-3 text-2xl font-semibold tracking-tight">
                        {metric.currency ? money(metric.value) : metric.value}
                      </p>
                    </div>
                    <div className="rounded-xl bg-primary/10 p-2.5 text-primary">
                      <Icon className="size-5" />
                    </div>
                  </div>
                  <p className="mt-3 text-xs text-muted-foreground">
                    {metric.detail}
                  </p>
                </article>
              );
            })}
      </section>

      <section id="bookings" className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold">Recent bookings</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            The latest service activity for your account.
          </p>
        </div>
        {bookingsError ? (
          <div
            role="alert"
            className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive"
          >
            Recent bookings could not be loaded.
          </div>
        ) : bookingsPending ? (
          <div className="h-40 animate-pulse rounded-2xl bg-muted" />
        ) : (
          <BookingList
            bookings={bookingsResponse?.data.bookings ?? []}
            role={role}
          />
        )}
      </section>
    </div>
  );
}
