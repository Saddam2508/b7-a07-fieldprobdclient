"use client";

import { useQuery } from "@tanstack/react-query";
import { getDashboardBookings, getDashboardStats } from "@/api";
import type { UserRole } from "@/types";

export function useDashboardStats(role: UserRole) {
  return useQuery({
    queryKey: ["dashboard-stats", role],
    queryFn: ({ signal }) => getDashboardStats(role, signal),
  });
}

export function useDashboardBookings(role: UserRole) {
  return useQuery({
    queryKey: ["dashboard-bookings", role],
    queryFn: ({ signal }) => getDashboardBookings(role, signal),
  });
}
