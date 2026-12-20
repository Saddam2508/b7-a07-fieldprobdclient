import { CalendarDays, Wrench } from "lucide-react";
import type { DashboardBooking } from "@/api";
import type { UserRole } from "@/types";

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

export default function BookingList({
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
