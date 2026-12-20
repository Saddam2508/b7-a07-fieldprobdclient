import apiClient from "@/lib/apiClient";

export interface PublicService {
  id: string;
  title: string;
  description: string | null;
  price: number;
  duration: number | null;
  category: {
    id: string;
    name: string;
  };
  technician: {
    location: string | null;
  };
}

export interface PublicServicesResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    services: PublicService[];
    pagination: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
  };
}

export function getPublicServices() {
  return apiClient<PublicServicesResponse>(
    "/api/v1/services?page=1&limit=6&sortBy=createdAt&sortOrder=desc",
    { cache: "no-store", retry: 0, timeout: 8000 },
  );
}
