import type { CurrentUser } from "./user.type";

export interface RegistrationPayload {
  name: string;
  email: string;
  password: string;
  role?: "CUSTOMER" | "TECHNICIAN";
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface VerifyAccountPayload {
  email: string;
  otp: string;
}

export interface ApiResponse<T> {
  success: boolean;
  statusCode: number;
  message: string;
  data: T;
}

export type CurrentUserResponse = ApiResponse<{ profile: CurrentUser }>;

export interface VerifyAccountResponse {
  message: string;
  user: unknown;
}

export interface ResendOtpResponse {
  message: string;
  otp: {
    message: string;
    expiresIn: number;
    resendAfter: number;
  };
}

export interface ForgotPasswordPayload {
  email: string;
}

export interface ForgotPasswordResponse {
  message: string;
  otp?: {
    message: string;
    expiresIn: number;
    resendAfter: number;
  };
}

export interface ResetPasswordPayload {
  email: string;
  otp: string;
  newPassword: string;
  confirmPassword: string;
}

export interface ResetPasswordResponse {
  message: string;
}
