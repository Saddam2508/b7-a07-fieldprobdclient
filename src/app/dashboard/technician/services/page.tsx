import WorkspacePage from "@/components/dashboard/workspace-page";

export default function Page() {
  return (
    <WorkspacePage
      title="My services"
      path="/api/v1/services/my-services?page=1&limit=20"
      collection="services"
      userRole="TECHNICIAN"
      kind="service"
    />
  );
}
