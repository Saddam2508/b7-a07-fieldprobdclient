import WorkspacePage from "@/components/dashboard/workspace-page";

export default function Page() {
  return (
    <WorkspacePage
      title="Activity log"
      path="/api/v1/admin/audit-logs?page=1&limit=20"
      collection="logs"
      userRole="ADMIN"
    />
  );
}
