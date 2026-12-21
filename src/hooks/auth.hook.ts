import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getMe,
  googleOAuth,
  resendVerificationOtp,
  forgotPassword,
  resetPassword,
  userLogin,
  userLogout,
  userRegistration,
  verifyAccount,
} from "@/api";
import type { CurrentUserResponse } from "@/types";

export function useLogin() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: userLogin,
    onSuccess: async () => {
      await queryClient.cancelQueries({ queryKey: ["user"], exact: true });
      queryClient.removeQueries({ queryKey: ["user"], exact: true });
      try {
        await queryClient.fetchQuery({
          queryKey: ["user"],
          queryFn: ({ signal }) => getMe(signal),
          staleTime: 0,
          retry: false,
        });
      } catch {
        queryClient.setQueryData<CurrentUserResponse | null>(["user"], null);
      }
    },
  });
}

export function useVerifyAccount() {
  return useMutation({
    mutationFn: verifyAccount,
  });
}

export function useResendVerificationOtp() {
  return useMutation({
    mutationFn: resendVerificationOtp,
  });
}

export function useForgotPassword() {
  return useMutation({
    mutationFn: forgotPassword,
  });
}

export function useResetPassword() {
  return useMutation({
    mutationFn: resetPassword,
  });
}

export function useRegistration() {
  return useMutation({
    mutationFn: userRegistration,
  });
}

export function useLogout() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: userLogout,
    onSuccess: async () => {
      await Promise.all([
        queryClient.cancelQueries({ queryKey: ["user"] }),
        queryClient.cancelQueries({ queryKey: ["dashboard-stats"] }),
        queryClient.cancelQueries({ queryKey: ["dashboard-bookings"] }),
      ]);
      queryClient.setQueryData<CurrentUserResponse | null>(["user"], null);
    },
  });
}

export function useGoogleOAuth() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: googleOAuth,
    onSuccess: async () => {
      await queryClient.cancelQueries({ queryKey: ["user"], exact: true });
      queryClient.removeQueries({ queryKey: ["user"], exact: true });
      try {
        await queryClient.fetchQuery({
          queryKey: ["user"],
          queryFn: ({ signal }) => getMe(signal),
          staleTime: 0,
          retry: false,
        });
      } catch {
        queryClient.setQueryData<CurrentUserResponse | null>(["user"], null);
      }
    },
  });
}

export function useGetMe() {
  return useQuery<CurrentUserResponse | null>({
    queryKey: ["user"],
    queryFn: ({ signal }) => getMe(signal),
    retry: false,
    staleTime: (query) => query.state.data === null ? Infinity : 60 * 1000,
  });
}
