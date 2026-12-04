import { AdminModule } from "@/components/admin/admin-module";
export default function ServicesAdminPage() {
  return <AdminModule title="Services" description="Manage the nine service categories and named services." permission="content.edit" items={["Create drafts", "Submit for review", "Publish approved content", "Edit metadata", "Manage FAQs", "View revisions"]} />;
}
