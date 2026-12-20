"use client";

import { useCallback, useEffect, useState } from "react";
import {
  type CredentialDocument,
  getMyTechnicianApplication,
  submitTechnicianApplication,
  type TechnicianApplication,
  uploadCredentialDocument,
} from "@/api";

const allowedTypes = ["application/pdf", "image/jpeg", "image/png"];
const inputClass = "w-full rounded-lg border bg-background px-3 py-2 text-sm";

export default function TechnicianApplicationForm() {
  const [application, setApplication] = useState<TechnicianApplication | null>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [uploadedIds, setUploadedIds] = useState<string[]>([]);
  const [credentialType, setCredentialType] = useState("");
  const [credentialNumber, setCredentialNumber] = useState("");
  const [issuingAuthority, setIssuingAuthority] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const response = await getMyTechnicianApplication();
      const current = response.data.application;
      setApplication(current);
      if (current) {
        setCredentialType(current.credentialType);
        setCredentialNumber(current.credentialNumber ?? "");
        setIssuingAuthority(current.issuingAuthority ?? "");
        setNotes(current.notes ?? "");
      }
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not load application status.");
    } finally { setLoading(false); }
  }, []);

  useEffect(() => { void load(); }, [load]);

  function chooseFiles(selection: FileList | null) {
    setError("");
    if (!selection) return;
    const next = Array.from(selection);
    const invalid = next.find((file) => !allowedTypes.includes(file.type) || file.size > 5 * 1024 * 1024);
    if (invalid) {
      setError(`${invalid.name} is not a supported PDF/JPEG/PNG file under 5 MB.`);
      return;
    }
    setFiles(next);
    setUploadedIds([]);
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(""); setNotice(""); setSaving(true);
    try {
      if (!files.length) throw new Error("Upload current credential documents before submitting or resubmitting.");
      let documentIds = uploadedIds;
      if (!documentIds.length) {
        const uploaded: CredentialDocument[] = [];
        for (const file of files) {
          const response = await uploadCredentialDocument(file);
          uploaded.push(response.data.document);
        }
        documentIds = uploaded.map((document) => document.id);
        setUploadedIds(documentIds);
      }
      const response = await submitTechnicianApplication({
        credentialType,
        ...(credentialNumber.trim() && { credentialNumber: credentialNumber.trim() }),
        ...(issuingAuthority.trim() && { issuingAuthority: issuingAuthority.trim() }),
        ...(notes.trim() && { notes: notes.trim() }),
        documentIds,
      });
      setApplication(response.data.application);
      setFiles([]);
      setUploadedIds([]);
      setNotice("Your credential application was submitted for admin review.");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Application submission failed.");
    } finally { setSaving(false); }
  }

  if (loading) return <div className="h-40 animate-pulse rounded-2xl bg-muted" />;

  return <div className="mx-auto max-w-3xl space-y-6">
    <header><p className="text-sm font-medium text-primary">Technician onboarding</p><h1 className="mt-1 text-2xl font-semibold sm:text-3xl">Credential application</h1><p className="mt-2 text-sm text-muted-foreground">Email verification does not approve technician credentials. Submit supporting documents for admin review.</p></header>
    {application && <section className="rounded-xl border bg-background p-4"><div className="flex flex-wrap items-center justify-between gap-2"><h2 className="font-semibold">Application status</h2><span className="rounded-full bg-muted px-3 py-1 text-sm font-medium">{application.status}</span></div><p className="mt-2 text-sm text-muted-foreground">Submitted {new Date(application.submittedAt).toLocaleString()}</p>{application.rejectionReason && <p className="mt-3 rounded-lg bg-destructive/10 p-3 text-sm text-destructive">Reason: {application.rejectionReason}</p>}{application.status === "APPROVED" && <p className="mt-3 text-sm text-emerald-700">Your credential is approved. Technician services and job actions are enabled.</p>}{application.documents.length > 0 && <p className="mt-3 text-sm text-muted-foreground">Documents on file: {application.documents.map((document) => document.fileName).join(", ")}</p>}</section>}
    {(!application || application.status === "REJECTED") && <form onSubmit={submit} className="space-y-4 rounded-2xl border bg-background p-4 sm:p-6">
      <label className="block space-y-1.5 text-sm font-medium">Credential type<input className={inputClass} required minLength={2} maxLength={120} value={credentialType} onChange={(event) => setCredentialType(event.target.value)} placeholder="Trade certificate or qualification" /></label>
      <div className="grid gap-4 sm:grid-cols-2"><label className="space-y-1.5 text-sm font-medium">Credential number (optional)<input className={inputClass} maxLength={255} value={credentialNumber} onChange={(event) => setCredentialNumber(event.target.value)} /></label><label className="space-y-1.5 text-sm font-medium">Issuing authority (optional)<input className={inputClass} maxLength={255} value={issuingAuthority} onChange={(event) => setIssuingAuthority(event.target.value)} /></label></div>
      <label className="block space-y-1.5 text-sm font-medium">Notes<textarea className={`${inputClass} min-h-24`} maxLength={5000} value={notes} onChange={(event) => setNotes(event.target.value)} /></label>
      <label className="block space-y-1.5 text-sm font-medium">Supporting documents (PDF, JPEG or PNG; max 5 MB each)<input className={inputClass} type="file" accept="application/pdf,image/jpeg,image/png" multiple onChange={(event) => chooseFiles(event.target.files)} /></label>
      {files.length > 0 && <ul className="space-y-1 text-sm text-muted-foreground">{files.map((file) => <li key={`${file.name}-${file.size}`}>{file.name} · {(file.size / 1024).toFixed(0)} KB</li>)}</ul>}
      {error && <p role="alert" className="rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive">{error}</p>}{notice && <output className="block rounded-lg bg-emerald-50 p-3 text-sm text-emerald-800">{notice}</output>}
      <button type="submit" disabled={saving || credentialType.trim().length < 2} className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:opacity-50">{saving ? "Uploading and submitting…" : application ? "Resubmit for review" : "Submit for review"}</button>
    </form>}
  </div>;
}
