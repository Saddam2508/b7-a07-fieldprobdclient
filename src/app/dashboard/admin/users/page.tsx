import WorkspacePage from "@/components/dashboard/workspace-page";

export default function Page() {
  return (
    <WorkspacePage
      title="Users"
      path="/api/v1/admin/users?page=1&limit=20"
      collection="users"
      userRole="ADMIN"
      kind="users"
    />
  );
}
