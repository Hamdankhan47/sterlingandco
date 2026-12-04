# Missing Information and Credentials

This file lists items that are required before specific website features can be completed or published.

## Credentials Required

- [ ] Supabase project URL
- [ ] Supabase publishable/anon key
- [ ] Supabase service-role key
- [ ] Supabase Auth redirect URL for development
- [ ] Supabase Auth redirect URL for production
- [ ] Microsoft Entra tenant ID
- [ ] Microsoft Entra application/client ID
- [ ] Microsoft Entra client secret or approved secretless configuration
- [ ] Microsoft provider redirect URL
- [ ] Storage bucket configuration
- [ ] Production domain
- [ ] Spam-protection provider and credentials, if a hosted provider is selected
- [ ] Interactive map provider and API key, if required

Completed independently:

- [x] Environment-variable template
- [x] Initial PostgreSQL schema
- [x] Role, permission and seed migrations
- [x] Baseline RLS policies
- [x] Centralised enquiry validation
- [x] Server-side enquiry endpoint
- [x] Protected admin route structure
- [x] Email/password auth scaffold
- [x] Password-recovery scaffold

## Supplied Later

### Company and Legal

- [ ] Exact establishment year
- [ ] Official company registration number
- [ ] VAT number, if applicable
- [ ] Public data controller identity
- [ ] Privacy-notice contact and subject-rights process
- [ ] Privacy notice retention periods
- [ ] Cookie notice and consent configuration
- [ ] Data Protection Officer or accountable privacy contact, if applicable
- [ ] Approved company legal disclosures

### Brand and Contact

- [ ] Official Sterling & CO logo files
- [ ] Brand asset pack or official colour values
- [ ] Preferred professional photography
- [ ] Phone number
- [ ] Public email address
- [ ] LinkedIn URL
- [ ] Facebook URL
- [ ] Instagram URL
- [ ] X URL
- [ ] Map location confirmation
- [ ] Office and meeting photographs

### People and Qualifications

- [ ] Staff names
- [ ] Staff roles
- [ ] Staff photographs
- [ ] Staff biographies
- [ ] ACCA-qualified accountant public title
- [ ] Approved wording that describes the individual accurately
- [ ] Named reviewers for tax and compliance content
- [ ] Approved evidence for the accountant’s qualifications and permitted public wording
- [ ] Verified company experience statement or establishment date
- [ ] Genuine client testimonials and written permission to publish
- [ ] Approved client or company statistics, if any
- [ ] Verified professional affiliations, if any

### Service and Industry Content

- [ ] Approved descriptions for all nine service categories
- [ ] Approved definitions of named services
- [ ] Specific enquiry and qualification questions
- [ ] Relevant FAQs
- [ ] Industry-specific approved copy
- [ ] Confirmation of which industry experience is verified
- [ ] Consultation process details
- [ ] Pricing or fee-information policy
- [ ] Remote and in-person service process

### Resources and Downloads

- [ ] Approved articles
- [ ] Approved tax updates
- [ ] Approved business guides
- [ ] Approved company news
- [ ] Author names
- [ ] Publication and modification dates
- [ ] Downloadable files
- [ ] Download type for each resource
- [ ] Download privacy notice for gated files
- [ ] Resource approval and editorial policy

### Enquiry Operations

- [ ] Initial administrative users
- [ ] One email address or account for each intended administrative role
- [ ] Internal assignment structure
- [ ] Enquiry response targets
- [ ] Follow-up process
- [ ] Approved enquiry confirmation copy
- [ ] Approved service categories for enquiry routing
- [ ] Business data retention period

## Do Not Invent

The implementation must not publish or present as facts:

- Company registration or VAT details
- Establishment year
- Staff names or qualifications
- ACCA registration or accreditation of the firm
- Client testimonials
- Client statistics
- Financial performance claims
- Specialist industry experience
- Specific SIC five-digit codes
- Tax advice or unreviewed tax updates
- External provider integrations that are not configured

## Implementation Status

The following can proceed without the missing items:

- Public routes and reusable templates
- Theme and shared layout
- Database schema and migrations
- Validation schemas
- Enquiry form structure
- Admin route structure
- Role and permission definitions
- Supabase integration structure
- Environment and deployment documentation

The following remain blocked until credentials or approvals are supplied:

- Live database persistence
- Supabase authentication
- Microsoft Entra sign-in
- Protected admin access
- File uploads
- Signed downloads
- Production contact details
- Live enquiry notifications
- Publishing real resources
