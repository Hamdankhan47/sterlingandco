export const serviceCategories = [
  { slug: "accounting", name: "Accounting", description: "Annual accounts and management accounts.", items: ["Annual accounts", "Management accounts"] },
  { slug: "advisory", name: "Advisory", description: "Business-focused guidance from an accounting perspective.", items: ["Advisory"] },
  { slug: "assurance", name: "Assurance", description: "Support designed to provide confidence in financial information.", items: ["Assurance"] },
  { slug: "bookkeeping", name: "Bookkeeping", description: "Help to keep financial records organised and up to date.", items: ["Bookkeeping"] },
  { slug: "company-secretarial", name: "Company Secretarial", description: "Support for company administration and compliance.", items: ["AML", "Client onboarding", "Companies House Verification"] },
  { slug: "consulting-and-it", name: "Consulting & IT", description: "Practical help with systems and software.", items: ["System setup", "Training"] },
  { slug: "other-services", name: "Other Services", description: "Additional accounting and business support.", items: ["Ad hoc", "Other", "Sales"] },
  { slug: "payroll", name: "Payroll", description: "Support for payroll preparation and administration.", items: ["Payroll", "Payroll setup", "Payroll: P11D"] },
  { slug: "tax-and-compliance", name: "Tax & Compliance", description: "Tax and statutory support for businesses and individuals.", items: ["Company secretarial", "Tax: CGT", "Tax: Corporation tax", "Tax: Other", "Tax: Partnerships", "Tax: Self assessment", "VAT"] },
] as const;

export const industries = [
  { slug: "manufacturing", name: "Manufacturing", sic: "C", description: "Accounting and business support considerations for manufacturing organisations." },
  { slug: "electricity-gas-steam-air-conditioning", name: "Electricity, Gas, Steam and Air Conditioning", sic: "D", description: "Support for organisations operating in utilities and energy-related activities." },
  { slug: "wholesale-retail-repair", name: "Wholesale and Retail Trade; Repair of Motor Vehicles", sic: "G", description: "Support for wholesale, retail and vehicle repair businesses." },
  { slug: "transportation-storage", name: "Transportation and Storage", sic: "H", description: "Accounting and business support for transport and storage organisations." },
  { slug: "accommodation-food-services", name: "Accommodation and Food Services", sic: "I", description: "Support for hospitality, accommodation and food service businesses." },
  { slug: "real-estate-activities", name: "Real Estate Activities", sic: "L", description: "Accounting and business support for real estate organisations." },
  { slug: "human-health-social-work", name: "Human Health and Social Work", sic: "Q", description: "Support for organisations in health and social work." },
  { slug: "other-service-activities", name: "Other Service Activities", sic: "S", description: "Accounting and business support for a broad range of service organisations." },
] as const;

export const resourceCategories = ["Articles", "Tax Updates", "Business Guides", "Company News", "Downloads"] as const;

export const faqs = [
  { question: "Do you work with limited companies?", answer: "Yes. Sterling & CO provides accounting and business support for limited companies across the United Kingdom." },
  { question: "Can I meet you remotely?", answer: "Yes. Remote and in-person meetings are available. Contact the team to discuss a suitable option." },
  { question: "How do I arrange a consultation?", answer: "Use the enquiry form to request a consultation and provide a brief summary of your requirements." },
] as const;
