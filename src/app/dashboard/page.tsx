"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import AuthLoading from "@/components/auth/auth-loading";
import { useGetMe } from "@/hooks";

const dashboardByRole = {
  ADMIN: "/dashboard/admin",
  SUPER_ADMIN: "/dashboard/admin",
  TECHNICIAN: "/dashboard/technician",
  CUSTOMER: "/dashboard/customer",
} as const;

export default function DashboardIndexPage() {
  const router = useRouter();
  const { data, isPending, isError } = useGetMe();
  const user = data?.data.profile;

  useEffect(() => {
    if (user) router.replace(dashboardByRole[user.role]);
    else if (isError) router.replace("/login");
  }, [router, user, isError]);

  return (
    <AuthLoading
      label={
        isPending ? "Opening your dashboard" : "Taking you to your workspace"
      }
    />
  );
}
