import { AdminModule } from "@/components/admin/admin-module";
export default function UsersAdminPage() {
  return <AdminModule title="Users & Roles" description="Manage accounts and server-side permissions." permission="users.manage" items={["Create users", "Edit users", "Deactivate users", "Assign roles", "Review permissions"]} />;
}
