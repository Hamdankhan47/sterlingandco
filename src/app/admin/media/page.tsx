import { AdminModule } from "@/components/admin/admin-module";
export default function MediaAdminPage() {
  return <AdminModule title="Media Library" description="Upload and manage website media." permission="media.manage" items={["Upload images", "Add alt text", "Manage files", "Upload downloads", "View file metadata"]} />;
}
