export type UserRole = "SUPER_ADMIN" | "ADMIN" | "TECHNICIAN" | "CUSTOMER";

export interface CurrentUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  activeStatus?: "BAN" | "UNBAN";
  profile?: { profilePhoto?: string | null; bio?: string | null } | null;
}
