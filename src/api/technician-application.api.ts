import apiClient from "@/lib/apiClient";

export type TechnicianApplicationStatus = "PENDING" | "APPROVED" | "REJECTED";

export interface CredentialDocument {
  id: string;
  fileName: string;
  mediaType: string;
  byteSize: number;
  createdAt: string;
}

export interface TechnicianApplication {
  id: string;
  credentialType: string;
  credentialNumber: string | null;
  issuingAuthority: string | null;
  notes: string | null;
  status: TechnicianApplicationStatus;
  rejectionReason: string | null;
  submittedAt: string;
  reviewedAt: string | null;
  reviewer?: { name: string } | null;
  user?: { id: string; name: string; email: string };
  documents: CredentialDocument[];
}

export interface ApiEnvelope<T> {
  success: boolean;
  message: string;
  data: T;
}

export function uploadCredentialDocument(file: File) {
  return apiClient<ApiEnvelope<{ document: CredentialDocument }>>(
    "/api/v1/technician-panel/application/documents",
    {
      method: "POST",
      body: file,
      headers: {
        "content-type": file.type,
        "x-file-name": encodeURIComponent(file.name),
      },
    },
  );
}

export function getMyTechnicianApplication() {
  return apiClient<ApiEnvelope<{ application: TechnicianApplication | null }>>(
    "/api/v1/technician-panel/application",
  );
}

export function submitTechnicianApplication(payload: {
  credentialType: string;
  credentialNumber?: string;
  issuingAuthority?: string;
  notes?: string;
  documentIds: string[];
}) {
  return apiClient<ApiEnvelope<{ application: TechnicianApplication }>>(
    "/api/v1/technician-panel/application",
    { method: "POST", body: payload },
  );
}

export function getTechnicianApplications(page: number, status = "PENDING") {
  return apiClient<ApiEnvelope<{
    applications: TechnicianApplication[];
    pagination: { page: number; limit: number; total: number; totalPages: number };
  }>>(`/api/v1/admin/technician-applications?page=${page}&limit=20&status=${status}`);
}

export function reviewTechnicianApplication(
  id: string,
  decision: { status: "APPROVED" } | { status: "REJECTED"; rejectionReason: string },
) {
  return apiClient<ApiEnvelope<{ application: TechnicianApplication }>>(
    `/api/v1/admin/technician-applications/${id}/decision`,
    { method: "PATCH", body: decision },
  );
}

export function getTechnicianApplication(id: string) {
  return apiClient<ApiEnvelope<{ application: TechnicianApplication }>>(
    `/api/v1/admin/technician-applications/${id}`,
  );
}

export async function downloadCredentialDocument(applicationId: string, documentId: string) {
  const response = await fetch(
    `/api/v1/admin/technician-applications/${encodeURIComponent(applicationId)}/documents/${encodeURIComponent(documentId)}`,
    { credentials: "include" },
  );
  if (!response.ok) {
    throw new Error(`Document download failed (${response.status}).`);
  }
  return response.blob();
}
