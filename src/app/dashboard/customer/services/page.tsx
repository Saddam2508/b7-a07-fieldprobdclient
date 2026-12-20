import WorkspacePage from "@/components/dashboard/workspace-page";

export default function Page() {
  return (
    <WorkspacePage
      title="Find a service"
      path="/api/v1/services?page=1&limit=30"
      collection="services"
      userRole="CUSTOMER"
      kind="booking"
    />
  );
}
