import WorkspacePage from "@/components/dashboard/workspace-page";

export default function Page() {
  return (
    <WorkspacePage
      title="Reviews"
      path="/api/v1/reviews/mine?page=1&limit=20"
      collection="reviews"
      userRole="CUSTOMER"
      kind="review"
    />
  );
}
