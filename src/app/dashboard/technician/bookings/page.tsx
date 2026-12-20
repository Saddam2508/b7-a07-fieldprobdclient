import WorkspacePage from "@/components/dashboard/workspace-page";

export default function Page() {
  return (
    <WorkspacePage
      title="Job requests"
      path="/api/v1/technician-panel/bookings?page=1&limit=20"
      collection="bookings"
      userRole="TECHNICIAN"
      kind="tech-bookings"
    />
  );
}
