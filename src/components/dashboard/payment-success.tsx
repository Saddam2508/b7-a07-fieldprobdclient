"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import apiClient from "@/lib/apiClient";
import type { ApiResult, PaymentResult } from "./payment-return.types";

export function PaymentSuccess() {
  const [result, setResult] = useState<PaymentResult | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const sessionId = new URLSearchParams(window.location.search).get("session_id");
    if (!sessionId) {
      setError("Payment session was not found.");
      return;
    }

    apiClient<ApiResult>(
      `/api/v1/payments/verify-session?session_id=${encodeURIComponent(sessionId)}`,
    )
      .then((response) => {
        setResult(response.data);
        if (response.data.verified && response.data.status === "PAID") {
          window.sessionStorage.removeItem("fieldprobd-checkout-session");
        }
      })
      .catch((cause: unknown) =>
        setError(
          cause instanceof Error
            ? cause.message
            : "Payment verification failed.",
        ),
      );
  }, []);

  const paid = result?.verified === true && result.status === "PAID";

  return (
    <section className="mx-auto max-w-xl rounded-2xl border bg-background p-6 text-center sm:p-10">
      <h1 className="text-2xl font-semibold">
        {paid ? "Payment confirmed" : "Payment confirmation pending"}
      </h1>
      <output className="mt-3 block text-muted-foreground">
        {error ||
          result?.message ||
          "Verifying with Stripe and waiting for payment confirmation…"}
      </output>
      <p className="mt-2 text-sm font-medium">
        Status: {result?.status ?? "PENDING"}
      </p>
      <Link
        className="mt-6 inline-flex rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
        href="/dashboard/customer/payments"
      >
        Back to payments
      </Link>
    </section>
  );
}
