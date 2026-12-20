import WorkspacePage from "@/components/dashboard/workspace-page";

export default function Page() {
  return (
    <WorkspacePage
      title="Customer profile"
      path="/api/auth/me"
      collection="profile"
      userRole="CUSTOMER"
      kind="customer-profile"
    />
  );
}
