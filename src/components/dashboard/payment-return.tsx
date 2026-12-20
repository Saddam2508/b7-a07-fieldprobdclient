"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import apiClient from "@/lib/apiClient";

type PaymentState = "PAID" | "PENDING" | "FAILED" | "CANCELLED" | "REFUNDED";
type PaymentResult = { verified: boolean; status: PaymentState; state: PaymentState; message: string };
type ApiResult = { success: boolean; message: string; data: PaymentResult };

export function PaymentSuccess() {
  const [result, setResult] = useState<PaymentResult | null>(null);
  const [error, setError] = useState("");
  useEffect(() => {
    const sessionId = new URLSearchParams(window.location.search).get("session_id");
    if (!sessionId) { setError("Payment session was not found."); return; }
    apiClient<ApiResult>(`/api/v1/payments/verify-session?session_id=${encodeURIComponent(sessionId)}`)
      .then((response) => {
        setResult(response.data);
        if (response.data.verified && response.data.status === "PAID") window.sessionStorage.removeItem("fieldprobd-checkout-session");
      })
      .catch((cause: unknown) => setError(cause instanceof Error ? cause.message : "Payment verification failed."));
  }, []);
  const paid = result?.verified === true && result.status === "PAID";
  return <section className="mx-auto max-w-xl rounded-2xl border bg-background p-6 text-center sm:p-10"><h1 className="text-2xl font-semibold">{paid ? "Payment confirmed" : "Payment confirmation pending"}</h1><output className="mt-3 block text-muted-foreground">{error || result?.message || "Verifying with Stripe and waiting for payment confirmation…"}</output><p className="mt-2 text-sm font-medium">Status: {result?.status ?? "PENDING"}</p><Link className="mt-6 inline-flex rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground" href="/dashboard/customer/payments">Back to payments</Link></section>;
}

export function PaymentCancel() {
  const [result, setResult] = useState<PaymentResult | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const queryId = new URLSearchParams(window.location.search).get("session_id");
    const sessionId = queryId || window.sessionStorage.getItem("fieldprobd-checkout-session");
    if (!sessionId) { setError("There is no active checkout session to cancel."); setLoading(false); return; }
    apiClient<ApiResult>("/api/v1/payments/cancel-session", { method: "POST", body: { session_id: sessionId } })
      .then((response) => {
        setResult(response.data);
        if (["CANCELLED", "PAID", "FAILED"].includes(response.data.state)) window.sessionStorage.removeItem("fieldprobd-checkout-session");
      })
      .catch((cause: unknown) => setError(cause instanceof Error ? cause.message : "Could not confirm checkout status."))
      .finally(() => setLoading(false));
  }, []);
  const title = result?.state === "PAID" ? "Payment confirmed" : result?.state === "PENDING" ? "Payment confirmation pending" : result?.state === "FAILED" ? "Payment failed" : "Checkout cancelled";
  return <section className="mx-auto max-w-xl rounded-2xl border bg-background p-6 text-center sm:p-10"><h1 className="text-2xl font-semibold">{loading ? "Checking checkout status…" : title}</h1><output className="mt-3 block text-muted-foreground">{error || result?.message || "The server is verifying and expiring the Checkout Session safely."}</output>{result?.state && <p className="mt-2 text-sm font-medium">Status: {result.state}</p>}<Link className="mt-6 inline-flex rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground" href={result?.state === "CANCELLED" || result?.state === "FAILED" ? "/dashboard/customer/bookings" : "/dashboard/customer/payments"}>Return to FieldProBD</Link></section>;
}
