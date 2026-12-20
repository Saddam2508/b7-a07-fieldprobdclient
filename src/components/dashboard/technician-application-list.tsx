"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import {
  getTechnicianApplications,
  type AdminTechnicianApplication,
} from "@/api";

export function TechnicianApplicationList() {
  const [rows, setRows] = useState<AdminTechnicianApplication[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [status, setStatus] = useState("PENDING");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await getTechnicianApplications(page, status);
      setRows(response.data.applications);
      setTotalPages(Math.max(1, response.data.totalPages));
    } catch (cause) {
      setError(
        cause instanceof Error ? cause.message : "Could not load applications.",
      );
    } finally {
      setLoading(false);
    }
  }, [page, status]);

  useEffect(() => {
    void load();
  }, [load]);

  return (
    <div className="space-y-5">
      <header>
        <p className="text-sm font-medium text-primary">Admin review</p>
        <h1 className="mt-1 text-2xl font-semibold sm:text-3xl">
          Technician applications
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Review credentials before enabling technician publishing and job
          actions.
        </p>
      </header>
      <label className="flex items-center gap-3 text-sm">
        Application status
        <select
          className="rounded-lg border bg-background px-3 py-2"
          value={status}
          onChange={(event) => {
            setStatus(event.target.value);
            setPage(1);
          }}
        >
          <option>PENDING</option>
          <option>APPROVED</option>
          <option>REJECTED</option>
        </select>
      </label>
      {error && (
        <p
          role="alert"
          className="rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive"
        >
          {error}
        </p>
      )}
      <section className="overflow-hidden rounded-2xl border bg-background">
        <div className="divide-y">
          {loading ? (
            <div className="p-6 text-sm text-muted-foreground">
              Loading applications…
            </div>
          ) : rows.length ? (
            rows.map((row) => (
              <Link
                key={row.id}
                href={`/dashboard/admin/technician-applications/${row.id}`}
                className="flex flex-col gap-2 p-4 hover:bg-muted/50 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <h2 className="font-medium">{row.user.name}</h2>
                  <p className="text-sm text-muted-foreground">
                    {row.user.email} · {row.credentialType}
                  </p>
                </div>
                <span className="text-sm text-muted-foreground">
                  {row.documents.length} documents ·{" "}
                  {new Date(row.submittedAt).toLocaleDateString()}
                </span>
              </Link>
            ))
          ) : (
            <p className="p-8 text-center text-sm text-muted-foreground">
              No applications in this status.
            </p>
          )}
        </div>
        <div className="flex items-center justify-between border-t px-4 py-3 text-sm">
          <button
            type="button"
            className="rounded-md border px-3 py-1.5 disabled:opacity-50"
            disabled={loading || page <= 1}
            onClick={() => setPage((value) => value - 1)}
          >
            Previous
          </button>
          <span>
            Page {page} of {totalPages}
          </span>
          <button
            type="button"
            className="rounded-md border px-3 py-1.5 disabled:opacity-50"
            disabled={loading || page >= totalPages}
            onClick={() => setPage((value) => value + 1)}
          >
            Next
          </button>
        </div>
      </section>
    </div>
  );
}
