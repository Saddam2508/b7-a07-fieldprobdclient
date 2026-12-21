"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { REGEXP_ONLY_DIGITS } from "input-otp";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";

import { Button } from "../ui/button";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "../ui/input-otp";

import { Field, FieldDescription, FieldError, FieldLabel } from "../ui/field";

import { useVerifyAccount, useResendVerificationOtp } from "@/hooks";

import { toast } from "../ui/toast";

const RESEND_COOLDOWN = 60;

interface VerifyAccountFormProps {
  mode: "customer" | "technician";
}

export default function VerifyAccountForm({
  mode = "customer",
}: VerifyAccountFormProps) {
  const searchParams = useSearchParams();
  const router = useRouter();

  const email = searchParams.get("email") || "";

  const [otp, setOtp] = useState("");
  const [isInvalid, setIsInvalid] = useState(false);
  const [resendTimer, setResendTimer] = useState(RESEND_COOLDOWN);

  const { mutate: verifyAccount, isPending: isVerifying } = useVerifyAccount();

  const { mutate: resendOtp, isPending: isResending } =
    useResendVerificationOtp();

  // Redirect if email is missing
  useEffect(() => {
    if (!email) {
      router.replace("/");
    }
  }, [email, router]);

  // Resend OTP countdown
  useEffect(() => {
    if (resendTimer <= 0) {
      return;
    }

    const timer = setTimeout(() => {
      setResendTimer((previous) => Math.max(previous - 1, 0));
    }, 1000);

    return () => clearTimeout(timer);
  }, [resendTimer]);

  // Verify OTP
  const handleOTP = () => {
    if (otp.length !== 6) {
      setIsInvalid(true);
      return;
    }

    if (!email || isVerifying) {
      return;
    }

    setIsInvalid(false);

    verifyAccount(
      {
        email,
        otp,
      },
      {
        onSuccess: (res) => {
          if (!res.success) {
            toast.add({
              title: "Verification Failed",
              description:
                res.message || "Something went wrong. Please try again.",
              type: "error",
            });

            return;
          }

          if (mode === "technician") {
            toast.add({
              title: "Verification Successful",
              description:
                "Your email is verified. Log in to complete your technician credential application.",
              type: "success",
            });
            router.push("/login");
            return;
          } else {
            toast.add({
              title: "Verification Successful",
              description: "Welcome onboard!",
              type: "success",
            });
            router.push("/");
          }
        },

        onError: (error) => {
          setIsInvalid(true);

          toast.add({
            title: "Verification Failed",
            description:
              error.message || "Something went wrong. Please try again.",
            type: "error",
          });
        },
      },
    );
  };

  // Resend OTP
  const handleResendOTP = () => {
    if (!email || resendTimer > 0 || isResending) {
      return;
    }

    resendOtp(
      { email },
      {
        onSuccess: (res) => {
          if (!res.success) {
            toast.add({
              title: "Resend Failed",
              description:
                res.message || "Unable to resend OTP. Please try again.",
              type: "error",
            });

            return;
          }

          const cooldown = res.data.otp.resendAfter;

          setResendTimer(cooldown);
          setOtp("");
          setIsInvalid(false);

          toast.add({
            title: "OTP Sent",
            description: "A new verification code has been sent to your email.",
            type: "success",
          });
        },

        onError: (error) => {
          toast.add({
            title: "Resend Failed",
            description:
              error.message || "Something went wrong. Please try again.",
            type: "error",
          });
        },
      },
    );
  };

  if (!email) {
    return null;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Verify Account</CardTitle>

        <CardDescription>
          Please provide the OTP we sent you in your email.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form
          id="otp-form"
          onSubmit={(event) => {
            event.preventDefault();
            event.stopPropagation();
            handleOTP();
          }}
        >
          <Field data-invalid={isInvalid}>
            <FieldLabel htmlFor="otp">OTP</FieldLabel>

            <InputOTP
              maxLength={6}
              onChange={(value) => {
                setOtp(value);

                if (isInvalid) {
                  setIsInvalid(false);
                }
              }}
              value={otp}
              autoComplete="off"
              name="otp"
              id="otp"
              pattern={REGEXP_ONLY_DIGITS}
            >
              <InputOTPGroup>
                <InputOTPSlot index={0} />
                <InputOTPSlot index={1} />
                <InputOTPSlot index={2} />
                <InputOTPSlot index={3} />
                <InputOTPSlot index={4} />
                <InputOTPSlot index={5} />
              </InputOTPGroup>
            </InputOTP>

            {isInvalid && (
              <FieldError
                errors={[
                  {
                    message: "Invalid code. Please try again.",
                  },
                ]}
              />
            )}

            <FieldDescription>
              {resendTimer > 0
                ? `Resend in ${resendTimer}s`
                : "Didn't receive the code? You can resend it now."}
            </FieldDescription>
          </Field>
        </form>
      </CardContent>

      <CardFooter className="flex gap-3">
        <Button
          type="button"
          variant="outline"
          disabled={resendTimer > 0 || isResending}
          onClick={handleResendOTP}
        >
          {isResending ? "Sending..." : "Resend"}
        </Button>

        <Button
          type="submit"
          form="otp-form"
          disabled={isVerifying || otp.length !== 6}
        >
          {isVerifying ? "Verifying..." : "Submit"}
        </Button>
      </CardFooter>
    </Card>
  );
}
