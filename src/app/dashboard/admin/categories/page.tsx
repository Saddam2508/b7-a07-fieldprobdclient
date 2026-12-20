import WorkspacePage from "@/components/dashboard/workspace-page";

export default function Page() {
  return (
    <WorkspacePage
      title="Categories"
      path="/api/v1/admin/categories?page=1&limit=50"
      collection="categories"
      userRole="ADMIN"
      kind="category"
    />
  );
}
