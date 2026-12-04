import { NextResponse } from "next/server";
import { createServiceSupabaseClient } from "@/lib/supabase/server";
import { enquirySchema } from "@/lib/validation/enquiry";

export async function POST(request: Request) {
  const payload = await request.json().catch(() => null);
  if (!payload) {
    return NextResponse.json({ error: "Invalid enquiry payload." }, { status: 400 });
  }

  const parsed = enquirySchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check the required fields and try again." },
      { status: 400 },
    );
  }

  if (parsed.data.website) {
    return NextResponse.json({ error: "Submission blocked." }, { status: 400 });
  }

  const supabase = createServiceSupabaseClient();
  if (!supabase) {
    return NextResponse.json(
      { error: "Enquiry storage is not configured yet." },
      { status: 503 },
    );
  }

  const { error } = await supabase.from("enquiries").insert({
    full_name: parsed.data.fullName,
    business_name: parsed.data.businessName,
    business_email: parsed.data.businessEmail,
    telephone: parsed.data.telephone || null,
    business_type: parsed.data.businessType,
    service: parsed.data.service,
    requirements: parsed.data.requirements,
    preferred_contact_method: parsed.data.preferredContactMethod,
  });

  if (error) {
    console.error("Failed to store enquiry", error.code);
    return NextResponse.json(
      { error: "The enquiry could not be stored. Please try again." },
      { status: 500 },
    );
  }

  return NextResponse.json({ success: true }, { status: 201 });
}
