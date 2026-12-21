"use client";

import { useForm } from "@tanstack/react-form";
import { Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import z from "zod";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "@/components/ui/toast";
import { useForgotPassword, useResetPassword } from "@/hooks";
import { resetPasswordSchema } from "@/validation";

export default function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email")?.trim() ?? "";
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [resendSeconds, setResendSeconds] = useState(60);
  const { mutate: resetPassword, isPending } = useResetPassword();
  const { mutate: resendOtp, isPending: isResending } = useForgotPassword();
  type ResetPasswordValues = z.infer<typeof resetPasswordSchema>;

  useEffect(() => {
    if (!email) router.replace("/forgot-password");
  }, [email, router]);

  useEffect(() => {
    if (resendSeconds <= 0) return;
    const timer = window.setTimeout(
      () => setResendSeconds((value) => Math.max(0, value - 1)),
      1000,
    );
    return () => window.clearTimeout(timer);
  }, [resendSeconds]);

  const form = useForm({
    defaultValues: {
      otp: "",
      newPassword: "",
      confirmPassword: "",
    } as ResetPasswordValues,
    validators: { onSubmit: resetPasswordSchema },
    onSubmit: ({ value }) => {
      if (!email) return;
      resetPassword(
        {
          email,
          otp: value.otp,
          newPassword: value.newPassword,
          confirmPassword: value.confirmPassword,
        },
        {
          onSuccess: (response) => {
            toast.add({
              title: "Password reset successful",
              description:
                response.message ||
                "Your password has been reset. Please log in.",
              type: "success",
            });
            router.replace("/login");
          },
          onError: (error) => {
            toast.add({
              title: "Password reset failed",
              description: error.message || "Please try again.",
              type: "error",
            });
          },
        },
      );
    },
  });

  function handleResend() {
    if (!email || resendSeconds > 0 || isResending) return;
    resendOtp(
      { email },
      {
        onSuccess: (response) => {
          setResendSeconds(response.data.otp?.resendAfter ?? 60);
          toast.add({
            title: "OTP resent",
            description: "A new password reset OTP was sent to your email.",
            type: "success",
          });
        },
        onError: (error) => {
          toast.add({
            title: "Could not resend OTP",
            description: error.message || "Please try again.",
            type: "error",
          });
        },
      },
    );
  }

  if (!email) return null;

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col items-center gap-2 text-center">
        <h1 className="text-2xl font-bold tracking-tight">Reset password</h1>
        <p className="text-balance text-sm text-muted-foreground">
          Enter the 6-digit OTP sent to <strong>{email}</strong>, then choose
          a new password.
        </p>
      </div>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          event.stopPropagation();
          form.handleSubmit();
        }}
      >
        <FieldGroup>
          <form.Field name="otp">
            {(field) => {
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor={field.name}>Verification OTP</FieldLabel>
                  <Input
                    id={field.name}
                    name={field.name}
                    inputMode="numeric"
                    maxLength={6}
                    pattern="[0-9]*"
                    placeholder="6-digit code"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(event) =>
                      field.handleChange(
                        event.target.value.replace(/\D/g, "").slice(0, 6),
                      )
                    }
                    aria-invalid={isInvalid}
                    autoComplete="one-time-code"
                  />
                  {isInvalid && (
                    <FieldError errors={field.state.meta.errors} />
                  )}
                </Field>
              );
            }}
          </form.Field>

          <form.Field name="newPassword">
            {(field) => {
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor={field.name}>New password</FieldLabel>
                  <div className="relative">
                    <Input
                      id={field.name}
                      name={field.name}
                      type={showPassword ? "text" : "password"}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(event) =>
                        field.handleChange(event.target.value)
                      }
                      aria-invalid={isInvalid}
                      className="pr-10"
                      autoComplete="new-password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((value) => !value)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                    >
                      {showPassword ? (
                        <EyeOff className="size-4" />
                      ) : (
                        <Eye className="size-4" />
                      )}
                    </button>
                  </div>
                  {isInvalid && (
                    <FieldError errors={field.state.meta.errors} />
                  )}
                </Field>
              );
            }}
          </form.Field>

          <form.Field name="confirmPassword">
            {(field) => {
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor={field.name}>
                    Confirm new password
                  </FieldLabel>
                  <div className="relative">
                    <Input
                      id={field.name}
                      name={field.name}
                      type={showConfirmPassword ? "text" : "password"}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(event) =>
                        field.handleChange(event.target.value)
                      }
                      aria-invalid={isInvalid}
                      className="pr-10"
                      autoComplete="new-password"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword((value) => !value)
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                      aria-label={
                        showConfirmPassword
                          ? "Hide password"
                          : "Show password"
                      }
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="size-4" />
                      ) : (
                        <Eye className="size-4" />
                      )}
                    </button>
                  </div>
                  {isInvalid && (
                    <FieldError errors={field.state.meta.errors} />
                  )}
                </Field>
              );
            }}
          </form.Field>

          <Button disabled={isPending} type="submit">
            {isPending ? (
              <>
                <Spinner /> Resetting password
              </>
            ) : (
              "Reset password"
            )}
          </Button>
        </FieldGroup>
      </form>

      <div className="text-center text-sm">
        <button
          type="button"
          disabled={resendSeconds > 0 || isResending}
          onClick={handleResend}
          className="font-medium text-primary underline underline-offset-4 disabled:text-muted-foreground disabled:no-underline"
        >
          {resendSeconds > 0
            ? `Resend OTP in ${resendSeconds}s`
            : "Resend OTP"}
        </button>
      </div>

      <FieldSeparator />

      <div className="text-center text-sm text-muted-foreground">
        <Link
          href="/login"
          className="font-medium underline underline-offset-4 hover:text-primary"
        >
          Back to login
        </Link>
      </div>
    </div>
  );
}
