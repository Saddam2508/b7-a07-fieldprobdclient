"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import {
  downloadCredentialDocument,
  getTechnicianApplication,
  getTechnicianApplications,
  reviewTechnicianApplication,
  type TechnicianApplication,
} from "@/api";

function saveBlob(blob: Blob, fileName: string) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = fileName;
  anchor.click();
  URL.revokeObjectURL(url);
}

export function TechnicianApplicationList() {
  const [rows, setRows] = useState<TechnicianApplication[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [status, setStatus] = useState("PENDING");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true); setError("");
    try {
      const response = await getTechnicianApplications(page, status);
      setRows(response.data.applications);
      setTotalPages(Math.max(1, response.data.pagination.totalPages));
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Could not load applications."); }
    finally { setLoading(false); }
  }, [page, status]);

  useEffect(() => { void load(); }, [load]);

  return <div className="space-y-5">
    <header><p className="text-sm font-medium text-primary">Admin review</p><h1 className="mt-1 text-2xl font-semibold sm:text-3xl">Technician applications</h1><p className="mt-2 text-sm text-muted-foreground">Review credentials before enabling technician publishing and job actions.</p></header>
    <label className="flex items-center gap-3 text-sm">Application status<select className="rounded-lg border bg-background px-3 py-2" value={status} onChange={(event) => { setStatus(event.target.value); setPage(1); }}><option>PENDING</option><option>APPROVED</option><option>REJECTED</option></select></label>
    {error && <p role="alert" className="rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive">{error}</p>}
    <section className="overflow-hidden rounded-2xl border bg-background"><div className="divide-y">{loading ? <div className="p-6 text-sm text-muted-foreground">Loading applications…</div> : rows.length ? rows.map((row) => <Link key={row.id} href={`/dashboard/admin/technician-applications/${row.id}`} className="flex flex-col gap-2 p-4 hover:bg-muted/50 sm:flex-row sm:items-center sm:justify-between"><div><h2 className="font-medium">{row.user?.name ?? "Technician"}</h2><p className="text-sm text-muted-foreground">{row.user?.email} · {row.credentialType}</p></div><span className="text-sm text-muted-foreground">{row.documents.length} documents · {new Date(row.submittedAt).toLocaleDateString()}</span></Link>) : <p className="p-8 text-center text-sm text-muted-foreground">No applications in this status.</p>}</div>
      <div className="flex items-center justify-between border-t px-4 py-3 text-sm"><button type="button" className="rounded-md border px-3 py-1.5 disabled:opacity-50" disabled={loading || page <= 1} onClick={() => setPage((value) => value - 1)}>Previous</button><span>Page {page} of {totalPages}</span><button type="button" className="rounded-md border px-3 py-1.5 disabled:opacity-50" disabled={loading || page >= totalPages} onClick={() => setPage((value) => value + 1)}>Next</button></div>
    </section>
  </div>;
}

export function TechnicianApplicationDetail() {
  const params = useParams<{ id: string }>();
  const id = params.id;
  const [application, setApplication] = useState<TechnicianApplication | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const load = useCallback(async () => {
    setLoading(true); setError("");
    try { setApplication((await getTechnicianApplication(id)).data.application); }
    catch (cause) { setError(cause instanceof Error ? cause.message : "Could not load this application."); }
    finally { setLoading(false); }
  }, [id]);

  useEffect(() => { void load(); }, [load]);

  async function decide(decision: { status: "APPROVED" } | { status: "REJECTED"; rejectionReason: string }) {
    setBusy(true); setError(""); setNotice("");
    try {
      const response = await reviewTechnicianApplication(id, decision);
      setApplication(response.data.application);
      setNotice(response.message);
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Decision failed."); }
    finally { setBusy(false); }
  }

  async function download(applicationId: string, docId: string, fileName: string) {
    try { saveBlob(await downloadCredentialDocument(applicationId, docId), fileName); }
    catch (cause) { setError(cause instanceof Error ? cause.message : "Document download failed."); }
  }

  if (loading) return <div className="h-40 animate-pulse rounded-2xl bg-muted" />;
  if (!application) return <div role="alert" className="text-sm text-destructive">{error || "Application not found."}</div>;

  return <div className="mx-auto max-w-3xl space-y-5">
    <Link href="/dashboard/admin/technician-applications" className="text-sm text-primary">← All applications</Link>
    <header><p className="text-sm font-medium text-primary">Technician credential review</p><h1 className="mt-1 text-2xl font-semibold">{application.user?.name}</h1><p className="mt-1 text-sm text-muted-foreground">{application.user?.email} · {application.status}</p></header>
    <section className="space-y-3 rounded-2xl border bg-background p-4 sm:p-6"><h2 className="font-semibold">Credential information</h2><p><span className="text-muted-foreground">Type:</span> {application.credentialType}</p><p><span className="text-muted-foreground">Number:</span> {application.credentialNumber || "Not provided"}</p><p><span className="text-muted-foreground">Issuer:</span> {application.issuingAuthority || "Not provided"}</p><p><span className="text-muted-foreground">Notes:</span> {application.notes || "None"}</p>{application.rejectionReason && <p className="text-destructive">Rejection reason: {application.rejectionReason}</p>}
      <div><h3 className="mb-2 font-medium">Private documents</h3><ul className="space-y-2">{application.documents.map((document) => <li key={document.id} className="flex flex-wrap items-center justify-between gap-2 rounded-lg border p-3"><span className="text-sm">{document.fileName} · {(document.byteSize / 1024).toFixed(0)} KB</span><button type="button" className="rounded-md border px-3 py-1.5 text-sm" onClick={() => void download(application.id, document.id, document.fileName)}>Download privately</button></li>)}</ul></div>
    </section>
    {error && <p role="alert" className="rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive">{error}</p>}{notice && <output className="block rounded-lg bg-emerald-50 p-3 text-sm text-emerald-800">{notice}</output>}
    {application.status === "PENDING" && <div className="flex flex-wrap gap-3"><button type="button" disabled={busy} className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white disabled:opacity-50" onClick={() => { if (window.confirm("Approve this technician credential application?")) void decide({ status: "APPROVED" }); }}>{busy ? "Saving…" : "Approve credentials"}</button><button type="button" disabled={busy} className="rounded-lg border border-destructive px-4 py-2 text-sm font-medium text-destructive disabled:opacity-50" onClick={() => { const rejectionReason = window.prompt("Reason for rejection"); if (rejectionReason?.trim()) void decide({ status: "REJECTED", rejectionReason: rejectionReason.trim() }); }}>{busy ? "Saving…" : "Reject application"}</button></div>}
  </div>;
}
