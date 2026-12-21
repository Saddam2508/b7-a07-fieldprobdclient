"use client";

import { useForm } from "@tanstack/react-form";
import Link from "next/link";
import { useRouter } from "next/navigation";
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
import { useForgotPassword } from "@/hooks";
import { forgotPasswordSchema } from "@/validation";

export default function ForgotPasswordForm() {
  const router = useRouter();
  const { mutate: requestReset, isPending } = useForgotPassword();
  type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>;

  const form = useForm({
    defaultValues: { email: "" } as ForgotPasswordValues,
    validators: { onSubmit: forgotPasswordSchema },
    onSubmit: ({ value }) => {
      requestReset(value, {
        onSuccess: (response) => {
          toast.add({
            title: "Password reset OTP sent",
            description:
              response.message ||
              "If an account exists, an OTP has been sent to the email.",
            type: "success",
          });
          const params = new URLSearchParams({ email: value.email });
          router.push(`/reset-password?${params.toString()}`);
        },
        onError: (error) => {
          toast.add({
            title: "Could not send OTP",
            description: error.message || "Please try again.",
            type: "error",
          });
        },
      });
    },
  });

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col items-center gap-2 text-center">
        <h1 className="text-2xl font-bold tracking-tight">Forgot password</h1>
        <p className="text-balance text-sm text-muted-foreground">
          Enter your email address to receive a password reset OTP.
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
          <form.Field name="email">
            {(field) => {
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor={field.name}>Email</FieldLabel>
                  <Input
                    id={field.name}
                    name={field.name}
                    type="email"
                    placeholder="you@example.com"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(event) =>
                      field.handleChange(event.target.value)
                    }
                    aria-invalid={isInvalid}
                    autoComplete="email"
                  />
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
                <Spinner /> Sending OTP
              </>
            ) : (
              "Send reset OTP"
            )}
          </Button>
        </FieldGroup>
      </form>

      <FieldSeparator />

      <div className="text-center text-sm text-muted-foreground">
        Remember your password?{" "}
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
