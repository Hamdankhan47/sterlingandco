import { AdminModule } from "@/components/admin/admin-module";
export default function EnquiriesAdminPage() {
  return <AdminModule title="Enquiry Management" description="Search, assign and progress enquiries." permission="enquiries.manage" items={["View enquiries", "Change status", "Add internal notes", "Record communication", "Set follow-up dates", "View activity history"]} />;
}
