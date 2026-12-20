import apiClient from "@/lib/apiClient";
import type { ApiResponse, UserRole } from "@/types";

export interface AdminDashboardStats {
  users: number;
  technicians: number;
  services: number;
  bookings: number;
  pendingBookings: number;
  completedBookings: number;
  paidPayments: number;
  revenue: number | string;
}

export interface TechnicianDashboardStats {
  totalServices: number;
  pendingRequests: number;
  upcomingJobs: number;
  completedJobs: number;
  totalEarnings: number | string;
}

export interface CustomerDashboardStats {
  totalBookings: number;
  pendingBookings: number;
  upcomingBookings: number;
  completedBookings: number;
  totalSpent: number | string;
}

export type DashboardStats =
  | AdminDashboardStats
  | TechnicianDashboardStats
  | CustomerDashboardStats;

export interface DashboardBooking {
  id: string;
  scheduledAt: string;
  status: string;
  service?: { title?: string } | null;
  customer?: { name?: string } | null;
}

interface BookingListResponse {
  bookings: DashboardBooking[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export function getDashboardStats(role: UserRole, signal?: AbortSignal) {
  const endpoint =
    role === "ADMIN" || role === "SUPER_ADMIN"
      ? "/api/v1/admin/dashboard/stats"
      : role === "TECHNICIAN"
        ? "/api/v1/technicians/dashboard/stats"
        : "/api/v1/customer-panel/dashboard/stats";

  return apiClient<ApiResponse<{ stats: DashboardStats }>>(endpoint, { signal });
}

export function getDashboardBookings(role: UserRole, signal?: AbortSignal) {
  const endpoint =
    role === "ADMIN" || role === "SUPER_ADMIN"
      ? "/api/v1/admin/bookings?page=1&limit=5"
      : role === "TECHNICIAN"
        ? "/api/v1/technician-panel/bookings?page=1&limit=5"
        : "/api/v1/bookings?page=1&limit=5";

  return apiClient<ApiResponse<BookingListResponse>>(endpoint, { signal });
}
