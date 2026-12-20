export type PaymentState =
  | "PAID"
  | "PENDING"
  | "FAILED"
  | "CANCELLED"
  | "REFUNDED";

export type PaymentResult = {
  verified: boolean;
  status: PaymentState;
  state: PaymentState;
  message: string;
};

export type ApiResult = {
  success: boolean;
  message: string;
  data: PaymentResult;
};
