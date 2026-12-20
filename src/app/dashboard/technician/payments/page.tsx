import WorkspacePage from "@/components/dashboard/workspace-page";

export default function Page() {
  return (
    <WorkspacePage
      title="Payments"
      path="/api/v1/payments?page=1&limit=20"
      collection="payments"
      userRole="TECHNICIAN"
    />
  );
}
