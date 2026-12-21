"use client";

import { useCallback, useEffect, useState } from "react";
import apiClient from "@/lib/apiClient";

type Row = {
  [key: string]: unknown;
  id: string;
  name?: string;
  title?: string;
  service?: { title?: string } | null;
  email?: string;
  status?: string;
  activeStatus?: string;
  price?: number | string;
  scheduledAt?: string;
  description?: string;
  technicianId?: string;
  technician?: { id?: string } | null;
  payment?: { status?: string } | null;
};
type ApiEnvelope = { data?: Record<string, unknown>; message?: string };
type BookingSlot = { startAt: string; endAt: string };
type Props = {
  title: string;
  path: string;
  collection: string;
  userRole: "ADMIN" | "TECHNICIAN" | "CUSTOMER";
  kind?: string;
};

const inputClass = "min-w-0 rounded-lg border bg-background px-3 py-2 text-sm";
const buttonClass =
  "rounded-lg bg-primary px-3 py-2 text-sm font-medium text-primary-foreground disabled:opacity-50";
function allowedNextStatuses(current: string | undefined, admin: boolean) {
  if (current === "PENDING") return admin ? ["ACCEPTED", "DECLINED", "CANCELLED"] : ["ACCEPTED", "DECLINED"];
  if (current === "ACCEPTED") return admin ? ["IN_PROGRESS", "CANCELLED"] : ["IN_PROGRESS"];
  if (current === "IN_PROGRESS") return ["COMPLETED"];
  return [];
}

export default function WorkspacePage({
  title,
  path,
  collection,
  userRole: role,
  kind,
}: Props) {
  const [rows, setRows] = useState<Row[]>([]);
  const [reviewBookings, setReviewBookings] = useState<Row[]>([]);
  const [categoryRows, setCategoryRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState("");
  const [notice, setNotice] = useState("");
  const [values, setValues] = useState<Record<string, string>>({});
  const [originalValues, setOriginalValues] = useState<Record<string, string>>({});
  const [availableSlots, setAvailableSlots] = useState<BookingSlot[]>([]);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const requestPath = path.replace(/([?&])page=\d+/, `$1page=${page}`);
      const specialPath = kind === "tech-profile" || kind === "availability"
        ? "/api/v1/technician-panel/profile"
        : requestPath;
      const response = await apiClient<ApiEnvelope>(specialPath);
      const data = (response?.data ?? response) as Record<string, unknown>;
      if (kind === "tech-profile") {
        const profile = data.profile as Record<string, unknown>;
        const profileValues = {
          bio: String(profile.bio ?? ""),
          skills: Array.isArray(profile.skills) ? profile.skills.join(", ") : "",
          experience: String(profile.experience ?? ""),
          hourlyRate: String(profile.hourlyRate ?? ""),
          location: String(profile.location ?? ""),
        };
        setValues(profileValues);
        setOriginalValues(profileValues);
        setRows([]);
        return;
      }
      if (kind === "availability") {
        const profile = data.profile as Record<string, unknown>;
        const schedule = Array.isArray(profile.availability) ? (profile.availability as Row[]) : [];
        const currentValues: Record<string, string> = {};
        for (const slot of schedule) {
          const day = String(slot.dayOfWeek);
          currentValues[`start-${day}`] = String(slot.startTime ?? "");
          currentValues[`end-${day}`] = String(slot.endTime ?? "");
        }
        setValues(currentValues);
        setRows([]);
        return;
      }
      if (kind === "customer-profile") {
        const profile = data.profile as Record<string, unknown> | undefined;
        const details = profile?.profile as Record<string, unknown> | undefined;
        setValues({
          name: String(profile?.name ?? ""),
          email: String(profile?.email ?? ""),
          profilePhoto: String(details?.profilePhoto ?? ""),
          bio: String(details?.bio ?? ""),
        });
      }
      const items = data[collection];
      setRows(Array.isArray(items) ? (items as Row[]) : []);
      if (kind === "review") {
        const bookingResponse = await apiClient<ApiEnvelope>(
          "/api/v1/bookings?page=1&limit=100",
        );
        const bookingData = (bookingResponse?.data ?? bookingResponse) as Record<string, unknown>;
        const bookings = bookingData.bookings;
        setReviewBookings(
          Array.isArray(bookings)
            ? (bookings as Row[]).filter((booking) => booking.status === "COMPLETED" && !booking.review)
            : [],
        );
      }
      const pager = data.pagination as { page?: number; totalPages?: number } | undefined;
      setTotalPages(Math.max(1, pager?.totalPages ?? 1));
      if (kind === "service") {
        const categories = await apiClient<ApiEnvelope>(
          "/api/v1/categories?page=1&limit=100",
        );
        const categoryData = (categories?.data ?? categories) as Record<string, unknown>;
        const categoryItems =
          categoryData.serviceCategories ?? categoryData.categories;
        setCategoryRows(
          Array.isArray(categoryItems) ? (categoryItems as Row[]) : [],
        );
      }
    } catch (cause) {
      setError(
        cause instanceof Error ? cause.message : "Could not load this data.",
      );
    } finally {
      setLoading(false);
    }
  }, [collection, kind, page, path]);

  useEffect(() => {
    void load();
  }, [load]);

  async function mutate(
    url: string,
    method: string,
    body?: Record<string, unknown>,
  ) {
    setBusy(url);
    setNotice("");
    try {
      const result = await apiClient<ApiEnvelope>(url, { method, body });
      const paymentUrl = result?.data?.paymentUrl;
      const sessionId = result?.data?.sessionId;
      const urlValue = result?.data?.url;
      const checkoutUrl = result?.data?.checkoutUrl;
      const redirect = [paymentUrl, urlValue, checkoutUrl].find(
        (value): value is string => typeof value === "string",
      );
      if (redirect) {
        if (typeof sessionId === "string") window.sessionStorage.setItem("fieldprobd-checkout-session", sessionId);
        window.location.assign(redirect);
      }
      else {
        setNotice(result?.message || "Changes saved.");
        await load();
      }
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Request failed.");
    } finally {
      setBusy("");
    }
  }

  async function fetchSlots(service: Row) {
    const technicianId = service.technicianId ?? service.technician?.id;
    if (typeof technicianId !== "string") throw new Error("This service has no technician assigned.");
    setSlotsLoading(true);
    try {
      const response = await apiClient<{ data: { slots: BookingSlot[] } }>(
        `/api/v1/technicians/${encodeURIComponent(technicianId)}/availability/slots?serviceId=${encodeURIComponent(service.id)}`,
      );
      setAvailableSlots(response.data.slots);
      return response.data.slots;
    } finally { setSlotsLoading(false); }
  }

  async function createSelectedBooking() {
    const service = rows.find((row) => row.id === values.serviceId);
    if (!service || !values.slot) return;
    try {
      const slots = await fetchSlots(service);
      if (!slots.some((slot) => slot.startAt === values.slot)) {
        setValues((current) => ({ ...current, slot: "" }));
        setError("That time is no longer available. Choose another slot.");
        return;
      }
      await mutate("/api/v1/bookings", "POST", {
        serviceId: service.id,
        technicianId: service.technicianId ?? service.technician?.id,
        date: values.slot,
      });
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Could not verify availability."); }
  }

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (kind === "category") {
      void mutate("/api/v1/admin/categories", "POST", {
        name: values.name,
        description: values.description,
      });
      setValues({});
    } else if (kind === "service") {
      void mutate("/api/v1/services", "POST", {
        categoryId: values.categoryId,
        title: values.title,
        description: values.description,
        price: Number(values.price),
        duration: Number(values.duration),
      });
      setValues({});
    } else if (kind === "booking") {
      void createSelectedBooking();
    } else if (kind === "review") {
      const rating = Number(values.rating ?? "5");
      const booking = reviewBookings.find((item) => item.id === values.bookingId);
      const technicianId = booking?.technicianId ?? booking?.technician?.id;
      if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
        setError("Choose a rating from 1 to 5 stars.");
        return;
      }
      if (!booking || typeof technicianId !== "string") {
        setError("Choose an eligible completed booking before submitting a review.");
        return;
      }
      void mutate("/api/v1/reviews", "POST", {
        bookingId: booking.id,
        technicianId,
        rating,
        comment: values.comment,
      });
      setValues({});
    } else if (kind === "tech-profile") {
      const changed: Record<string, unknown> = {};
      if (values.bio !== originalValues.bio) changed.bio = values.bio || null;
      if (values.skills !== originalValues.skills && values.skills.trim()) changed.skills = values.skills.split(",").map((skill) => skill.trim()).filter(Boolean);
      if (values.experience.trim() && values.experience !== originalValues.experience && Number.isInteger(Number(values.experience)) && Number(values.experience) >= 0) changed.experience = Number(values.experience);
      if (values.hourlyRate.trim() && values.hourlyRate !== originalValues.hourlyRate && Number.isFinite(Number(values.hourlyRate)) && Number(values.hourlyRate) >= 0) changed.hourlyRate = Number(values.hourlyRate);
      if (values.location !== originalValues.location) changed.location = values.location || null;
      if (!Object.keys(changed).length) { setNotice("No profile changes to save."); return; }
      void mutate("/api/v1/technician-panel/profile", "PUT", changed);
    } else if (kind === "customer-profile") {
      void mutate("/api/auth/my-profile", "PUT", {
        name: values.name,
        email: values.email,
        profilePhoto: values.profilePhoto || undefined,
        bio: values.bio || undefined,
      });
    } else if (kind === "availability") {
      const availability = Array.from({ length: 7 }, (_, dayOfWeek) => ({
        dayOfWeek,
        startTime: values[`start-${dayOfWeek}`],
        endTime: values[`end-${dayOfWeek}`],
      })).filter((slot) => slot.startTime && slot.endTime);
      if (!availability.length) {
        setError("Set at least one complete day before saving.");
        return;
      }
      void mutate("/api/v1/technician-panel/availability", "PUT", {
        availability,
      });
    }
  }

  const heading = (row: Row) =>
    row.name ||
    row.title ||
    row.service?.title ||
    row.email ||
    row.id ||
    "Record";
  const detail = (row: Row) =>
    [
      row.email,
      row.status,
      row.activeStatus,
      row.price != null ? `৳${row.price}` : "",
      row.amount != null ? `৳${row.amount}` : "",
      row.scheduledAt ? new Date(row.scheduledAt).toLocaleString() : "",
    ]
      .filter(Boolean)
      .join(" · ");
  const showForm = [
    "category",
    "service",
    "booking",
    "review",
    "tech-profile",
    "availability",
    "customer-profile",
  ].includes(kind ?? "");

  return (
    <div className="space-y-6">
      <header>
        <p className="text-sm font-medium text-primary">Workspace</p>
        <h1 className="mt-1 text-2xl font-semibold sm:text-3xl">{title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Manage your FieldProBD {title.toLowerCase()} using your account
          permissions.
        </p>
      </header>
      {showForm && (
        <form
          onSubmit={submit}
          className="grid gap-3 rounded-2xl border bg-background p-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {kind === "category" && (
            <>
              <input
                className={inputClass}
                placeholder="Category name"
                required
                value={values.name ?? ""}
                onChange={(e) => setValues({ ...values, name: e.target.value })}
              />
              <input
                className={inputClass}
                placeholder="Description"
                value={values.description ?? ""}
                onChange={(e) =>
                  setValues({ ...values, description: e.target.value })
                }
              />
            </>
          )}
          {kind === "service" && (
            <>
              <select
                className={inputClass}
                required
                value={values.categoryId ?? ""}
                onChange={(e) =>
                  setValues({ ...values, categoryId: e.target.value })
                }
              >
                <option value="">
                  {loading
                    ? "Loading categories..."
                    : categoryRows.length
                      ? "Choose category"
                      : "No categories available"}
                </option>
                {categoryRows.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
              <input
                className={inputClass}
                placeholder="Service title"
                required
                value={values.title ?? ""}
                onChange={(e) =>
                  setValues({ ...values, title: e.target.value })
                }
              />
              <input
                className={inputClass}
                placeholder="Price (BDT)"
                type="number"
                min="0"
                required
                value={values.price ?? ""}
                onChange={(e) =>
                  setValues({ ...values, price: e.target.value })
                }
              />
              <input
                className={inputClass}
                placeholder="Duration (minutes)"
                type="number"
                min="1"
                required
                value={values.duration ?? ""}
                onChange={(e) =>
                  setValues({ ...values, duration: e.target.value })
                }
              />
              <input
                className={`${inputClass} sm:col-span-2`}
                placeholder="Description"
                value={values.description ?? ""}
                onChange={(e) =>
                  setValues({ ...values, description: e.target.value })
                }
              />
            </>
          )}
          {kind === "booking" && (
            <>
              <select
                className={inputClass}
                required
                value={values.serviceId ?? ""}
                onChange={async (e) => {
                  const serviceId = e.target.value;
                  setValues({ ...values, serviceId, slot: "", slotDate: "" });
                  setAvailableSlots([]);
                  setError("");
                  const service = rows.find((row) => row.id === serviceId);
                  if (service) {
                    try { await fetchSlots(service); }
                    catch (cause) { setError(cause instanceof Error ? cause.message : "Could not load available times."); }
                  }
                }}
              >
                <option value="">Choose a service</option>
                {rows.map((row) => (
                  <option key={row.id} value={row.id}>
                    {row.title} — ৳{row.price}
                  </option>
                ))}
              </select>
              <select className={inputClass} required disabled={slotsLoading || !availableSlots.length} value={values.slotDate ?? ""} onChange={(e) => setValues({ ...values, slotDate: e.target.value, slot: "" })}>
                <option value="">{slotsLoading ? "Loading available dates…" : "Choose an available date"}</option>
                {[...new Set(availableSlots.map((slot) => slot.startAt.slice(0, 10)))].map((day) => <option key={day} value={day}>{new Date(`${day}T00:00:00Z`).toLocaleDateString("en-BD", { dateStyle: "full", timeZone: "UTC" })}</option>)}
              </select>
              <select className={inputClass} required disabled={!values.slotDate} value={values.slot ?? ""} onChange={(e) => setValues({ ...values, slot: e.target.value })}>
                <option value="">Choose a start time</option>
                {availableSlots.filter((slot) => slot.startAt.startsWith(values.slotDate ?? "")).map((slot) => <option key={slot.startAt} value={slot.startAt}>{new Date(slot.startAt).toLocaleTimeString("en-BD", { hour: "numeric", minute: "2-digit", timeZone: "UTC" })} – {new Date(slot.endAt).toLocaleTimeString("en-BD", { hour: "numeric", minute: "2-digit", timeZone: "UTC" })} UTC</option>)}
              </select>
            </>
          )}
          {kind === "review" && (
            <>
              <select
                className={inputClass}
                required
                disabled={reviewBookings.length === 0}
                value={values.bookingId ?? ""}
                onChange={(e) =>
                  setValues({ ...values, bookingId: e.target.value })
                }
              >
                <option value="">Choose a completed booking</option>
                {reviewBookings.map((booking) => (
                  <option key={booking.id} value={booking.id}>
                    {booking.service?.title ?? "Service"} · {new Date(booking.scheduledAt ?? "").toLocaleDateString()}
                  </option>
                ))}
              </select>
              <select
                className={inputClass}
                required
                value={values.rating ?? "5"}
                onChange={(e) =>
                  setValues({ ...values, rating: e.target.value })
                }
              >
                {[5, 4, 3, 2, 1].map((n) => (
                  <option key={n} value={n}>
                    {n} stars
                  </option>
                ))}
              </select>
              <input
                className={inputClass}
                placeholder="Comment"
                value={values.comment ?? ""}
                onChange={(e) =>
                  setValues({ ...values, comment: e.target.value })
                }
              />
            </>
          )}
          {kind === "tech-profile" && (
            <>
              <input
                className={inputClass}
                placeholder="Skills, comma separated"
                value={values.skills ?? ""}
                onChange={(e) =>
                  setValues({ ...values, skills: e.target.value })
                }
              />
              <input
                className={inputClass}
                placeholder="Years of experience"
                type="number"
                min="0"
                value={values.experience ?? ""}
                onChange={(e) =>
                  setValues({ ...values, experience: e.target.value })
                }
              />
              <input
                className={inputClass}
                placeholder="Hourly rate (BDT)"
                type="number"
                min="0"
                value={values.hourlyRate ?? ""}
                onChange={(e) =>
                  setValues({ ...values, hourlyRate: e.target.value })
                }
              />
              <input
                className={inputClass}
                placeholder="Location"
                value={values.location ?? ""}
                onChange={(e) =>
                  setValues({ ...values, location: e.target.value })
                }
              />
              <input
                className={`${inputClass} sm:col-span-2`}
                placeholder="Professional bio"
                value={values.bio ?? ""}
                onChange={(e) => setValues({ ...values, bio: e.target.value })}
              />
            </>
          )}
          {kind === "customer-profile" && (
            <>
              <input
                className={inputClass}
                placeholder="Full name"
                required
                value={values.name ?? ""}
                onChange={(e) => setValues({ ...values, name: e.target.value })}
              />
              <input
                className={inputClass}
                placeholder="Email address"
                type="email"
                required
                value={values.email ?? ""}
                onChange={(e) =>
                  setValues({ ...values, email: e.target.value })
                }
              />
              <input
                className={inputClass}
                placeholder="Profile photo URL (optional)"
                value={values.profilePhoto ?? ""}
                onChange={(e) =>
                  setValues({ ...values, profilePhoto: e.target.value })
                }
              />
              <input
                className={`${inputClass} sm:col-span-2`}
                placeholder="About you (optional)"
                value={values.bio ?? ""}
                onChange={(e) => setValues({ ...values, bio: e.target.value })}
              />
            </>
          )}
          {kind === "availability" && (
            <>
              <p className="text-sm text-muted-foreground sm:col-span-2 lg:col-span-4">
                Set weekly hours below. Saving replaces your complete weekly
                availability.
              </p>
              {[
                "Sunday",
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
              ].map((day, index) => (
                <div
                  key={day}
                  className="grid grid-cols-[1fr_1fr_1fr] items-center gap-2 sm:col-span-2"
                >
                  <span className="text-sm">{day}</span>
                  <input
                    aria-label={`${day} start`}
                    className={inputClass}
                    type="time"
                    value={values[`start-${index}`] ?? ""}
                    onChange={(e) =>
                      setValues({
                        ...values,
                        [`start-${index}`]: e.target.value,
                      })
                    }
                  />
                  <input
                    aria-label={`${day} end`}
                    className={inputClass}
                    type="time"
                    value={values[`end-${index}`] ?? ""}
                    onChange={(e) =>
                      setValues({ ...values, [`end-${index}`]: e.target.value })
                    }
                  />
                </div>
              ))}
            </>
          )}
          <button
            type="submit"
            className={buttonClass}
            disabled={
              !!busy ||
              (kind === "service" &&
                (!categoryRows.length || !values.categoryId))
            }
          >
            {kind === "booking"
              ? "Book service"
              : kind === "service"
                ? "Create service"
                : kind === "review"
                  ? "Submit review"
                  : kind === "tech-profile"
                    ? "Save technician profile"
                    : kind === "customer-profile"
                      ? "Save profile"
                      : kind === "availability"
                        ? "Replace availability"
                        : "Add category"}
          </button>
        </form>
      )}
      {error && (
        <p
          role="alert"
          className="rounded-xl border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive"
        >
          {error}
        </p>
      )}
      {notice && (
        <output className="rounded-xl border border-emerald-300 bg-emerald-50 p-3 text-sm text-emerald-800">
          {notice}
        </output>
      )}
      {!["availability", "tech-profile", "customer-profile"].includes(
        kind ?? "",
      ) && (
        <section className="overflow-hidden rounded-2xl border bg-background">
          <div className="flex items-center justify-between border-b px-4 py-3">
            <h2 className="font-semibold">{title}</h2>
            <button
              type="button"
              className="rounded-md border px-3 py-1.5 text-sm"
              onClick={() => void load()}
            >
              Refresh
            </button>
          </div>
          {loading ? (
            <div className="space-y-3 p-4">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="h-14 animate-pulse rounded-lg bg-muted"
                />
              ))}
            </div>
          ) : rows.length === 0 ? (
            <div className="p-8 text-center text-sm text-muted-foreground">
              No records found.
            </div>
          ) : (
            <ul className="divide-y">
              {rows.map((row) => (
                <li
                  key={row.id}
                  className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <p className="truncate font-medium">{heading(row)}</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {detail(row) || row.description || "FieldProBD record"}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {kind === "users" && (
                      <button
                        type="button"
                        className="rounded-lg border px-3 py-2 text-sm"
                        disabled={!!busy}
                        onClick={() =>
                          void mutate(
                            `/api/v1/admin/users/${row.id}`,
                            "PATCH",
                            {
                              activeStatus:
                                row.activeStatus === "BAN" ? "UNBAN" : "BAN",
                            },
                          )
                        }
                      >
                        {row.activeStatus === "BAN" ? "Unban" : "Ban"}
                      </button>
                    )}
                    {(kind === "admin-bookings" || kind === "tech-bookings") && (
                      (() => {
                        const options = allowedNextStatuses(row.status, kind === "admin-bookings");
                        const endpoint = kind === "admin-bookings" ? `/api/v1/bookings/${row.id}/status` : `/api/v1/technician-panel/bookings/${row.id}`;
                        return options.length ? (
                      <select
                        aria-label="Update booking status"
                        className={inputClass}
                        value=""
                        onChange={(e) =>
                          void mutate(endpoint, "PATCH", { status: e.target.value })
                        }
                      >
                        <option value="">Change status…</option>
                        {options.map((s) => <option key={s} value={s}>{s.replaceAll("_", " ")}</option>)}
                      </select>
                        ) : null;
                      })()
                    )}
                    {kind === "service" && role === "TECHNICIAN" && (
                      <>
                        <button
                          type="button"
                          className="rounded-lg border px-3 py-2 text-sm"
                          onClick={() => {
                            const title = window.prompt(
                              "Service title",
                              row.title,
                            );
                            const price = window.prompt(
                              "Price in BDT",
                              String(row.price ?? ""),
                            );
                            if (
                              title &&
                              price &&
                              Number.isFinite(Number(price))
                            )
                              void mutate(
                                `/api/v1/services/${row.id}`,
                                "PATCH",
                                { title, price: Number(price) },
                              );
                          }}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className="rounded-lg border px-3 py-2 text-sm"
                          onClick={() => {
                            if (window.confirm("Delete this service?"))
                              void mutate(
                                `/api/v1/services/${row.id}`,
                                "DELETE",
                              );
                          }}
                        >
                          Delete
                        </button>
                      </>
                    )}
                    {kind === "category" && role === "ADMIN" && (
                      <>
                        <button
                          type="button"
                          className="rounded-lg border px-3 py-2 text-sm"
                          onClick={() => {
                            const name = window.prompt(
                              "Category name",
                              row.name,
                            );
                            if (name)
                              void mutate(
                                `/api/v1/categories/${row.id}`,
                                "PATCH",
                                { name },
                              );
                          }}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className="rounded-lg border px-3 py-2 text-sm"
                          onClick={() => {
                            if (window.confirm("Delete this category?"))
                              void mutate(
                                `/api/v1/categories/${row.id}`,
                                "DELETE",
                              );
                          }}
                        >
                          Delete
                        </button>
                      </>
                    )}
                    {kind === "customer-bookings" &&
                      ["PENDING", "ACCEPTED"].includes(row.status ?? "") && (
                        <button
                          type="button"
                          className="rounded-lg border px-3 py-2 text-sm"
                          onClick={() =>
                            void mutate(
                              `/api/v1/bookings/${row.id}/cancel`,
                              "PATCH",
                            )
                          }
                        >
                          Cancel
                        </button>
                      )}
                    {kind === "customer-bookings" &&
                      ["PENDING", "ACCEPTED", "IN_PROGRESS"].includes(row.status ?? "") && (
                        <button
                          type="button"
                          className="rounded-lg border px-3 py-2 text-sm"
                          onClick={() => {
                            const value = window.prompt(
                              "Enter the new date and time (YYYY-MM-DDTHH:mm)",
                            );
                            if (value) {
                              const scheduledAt = new Date(value);
                              if (!Number.isNaN(scheduledAt.getTime()))
                                void mutate(
                                  `/api/v1/bookings/${row.id}`,
                                  "PATCH",
                                  { scheduledAt: scheduledAt.toISOString() },
                                );
                            }
                          }}
                        >
                          Reschedule
                        </button>
                      )}
                    {kind === "customer-bookings" &&
                      row.status === "COMPLETED" && !["PENDING", "PAID"].includes(row.payment?.status ?? "") && (
                        <button
                          type="button"
                          className={buttonClass}
                          onClick={() =>
                            void mutate(
                              `/api/v1/payments/checkout/${row.id}`,
                              "POST",
                            )
                          }
                        >
                          Pay now
                        </button>
                      )}
                  </div>
                </li>
              ))}
            </ul>
          )}
          {totalPages > 1 && (
            <nav aria-label="List pagination" className="flex items-center justify-between border-t px-4 py-3">
              <button type="button" className="rounded-lg border px-3 py-2 text-sm disabled:opacity-50" disabled={page <= 1 || loading} onClick={() => setPage((current) => Math.max(1, current - 1))}>Previous</button>
              <span className="text-sm text-muted-foreground">Page {page} of {totalPages}</span>
              <button type="button" className="rounded-lg border px-3 py-2 text-sm disabled:opacity-50" disabled={page >= totalPages || loading} onClick={() => setPage((current) => Math.min(totalPages, current + 1))}>Next</button>
            </nav>
          )}
        </section>
      )}
    </div>
  );
}
