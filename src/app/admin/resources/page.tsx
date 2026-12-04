import { AdminModule } from "@/components/admin/admin-module";
export default function ResourcesAdminPage() {
  return <AdminModule title="Resources & Articles" description="Manage resources, downloads and publication workflows." permission="content.edit" items={["Create drafts", "Submit for review", "Publish approved content", "Schedule publication", "Manage direct downloads", "Manage gated downloads"]} />;
}
