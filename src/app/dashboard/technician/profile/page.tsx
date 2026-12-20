import WorkspacePage from "@/components/dashboard/workspace-page";

export default function Page() {
  return (
    <WorkspacePage
      title="Technician profile"
      path="/api/v1/technicians/dashboard/stats"
      collection="stats"
      userRole="TECHNICIAN"
      kind="tech-profile"
    />
  );
}
