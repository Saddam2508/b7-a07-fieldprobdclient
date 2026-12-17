export interface RegistrationPayload {
  name: string;
  email: string;
  password: string;
  patient: {
    contactNumber?: string;
  };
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
