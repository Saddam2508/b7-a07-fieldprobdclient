import WorkspacePage from "@/components/dashboard/workspace-page";

export default function Page() {
  return (
    <WorkspacePage
      title="Technician availability"
      path="/api/auth/me"
      collection="profile"
      userRole="TECHNICIAN"
      kind="availability"
    />
  );
}
