import apiClient from "@/lib/apiClient";
import type {
  ApiResponse,
  CurrentUserResponse,
  LoginPayload,
  RegistrationPayload,
  ResendOtpResponse,
  ForgotPasswordPayload,
  ForgotPasswordResponse,
  ResetPasswordPayload,
  ResetPasswordResponse,
  VerifyAccountPayload,
  VerifyAccountResponse,
} from "@/types";

export function userLogin(payload: LoginPayload) {
  return apiClient("/api/auth/login", { method: "POST", body: payload });
}

export function verifyAccount(payload: VerifyAccountPayload) {
  return apiClient<ApiResponse<VerifyAccountResponse>>(
    "/api/auth/verify-email",
    {
      method: "POST",
      body: payload,
    },
  );
}

export function resendVerificationOtp(payload: { email: string }) {
  return apiClient<ApiResponse<ResendOtpResponse>>(
    "/api/auth/resend-verification-otp",
    {
      method: "POST",
      body: payload,
    },
  );
}

export function forgotPassword(payload: ForgotPasswordPayload) {
  return apiClient<ApiResponse<ForgotPasswordResponse>>(
    "/api/auth/forgot-password",
    { method: "POST", body: payload },
  );
}

export function resetPassword(payload: ResetPasswordPayload) {
  return apiClient<ApiResponse<ResetPasswordResponse>>(
    "/api/auth/reset-password",
    { method: "POST", body: payload },
  );
}

export function userRegistration(payload: RegistrationPayload) {
  return apiClient("/api/auth/register", { method: "POST", body: payload });
}

export function userLogout() {
  return apiClient("/api/auth/logout", { method: "POST" });
}

export function getMe(signal?: AbortSignal) {
  return apiClient<CurrentUserResponse>("/api/auth/me", { signal });
}

export function googleOAuth(payload: { idToken: string }) {
  return apiClient("/api/auth/google", { method: "POST", body: payload });
}
