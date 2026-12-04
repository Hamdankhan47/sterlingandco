import { AdminModule } from "@/components/admin/admin-module";
export default function IndustriesAdminPage() {
  return <AdminModule title="Industries" description="Manage the eight industry entries." permission="content.edit" items={["Create drafts", "Submit for review", "Publish approved content", "Edit metadata", "Manage FAQs", "View revisions"]} />;
}
