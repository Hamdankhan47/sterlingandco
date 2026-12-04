import { AdminModule } from "@/components/admin/admin-module";
export default function AuditAdminPage() {
  return <AdminModule title="Audit Logs" description="Review administrative and content activity." permission="audit.view" items={["Authentication activity", "Content changes", "Enquiry changes", "Role changes", "Settings changes"]} />;
}
