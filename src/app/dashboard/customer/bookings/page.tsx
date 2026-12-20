import WorkspacePage from "@/components/dashboard/workspace-page";

export default function Page() {
  return (
    <WorkspacePage
      title="My bookings"
      path="/api/v1/bookings?page=1&limit=20"
      collection="bookings"
      userRole="CUSTOMER"
      kind="customer-bookings"
    />
  );
}
