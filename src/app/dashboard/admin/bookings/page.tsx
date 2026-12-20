import WorkspacePage from "@/components/dashboard/workspace-page";

export default function Page() {
  return (
    <WorkspacePage
      title="Bookings"
      path="/api/v1/admin/bookings?page=1&limit=20"
      collection="bookings"
      userRole="ADMIN"
      kind="admin-bookings"
    />
  );
}
