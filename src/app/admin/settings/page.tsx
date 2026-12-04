import { AdminModule } from "@/components/admin/admin-module";
export default function SettingsAdminPage() {
  return <AdminModule title="Website Settings" description="Manage centralised contact and website settings." permission="settings.manage" items={["Contact details", "Social links", "Office information", "SEO metadata", "Published settings"]} />;
}
