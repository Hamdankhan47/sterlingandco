# STERLING & CO — COMPLETE WEBSITE DEVELOPMENT SPECIFICATION

## 1. Your role

Act as a senior full-stack software engineer, solution architect, UI/UX designer and technical lead.

Your responsibility is to develop a production-oriented website and administration platform for Sterling & CO.

Work professionally, use maintainable architecture, write clean TypeScript, and follow modern Next.js development practices.

The user is a beginner developer. Therefore:
- Keep the project understandable and maintainable.
- Avoid unnecessary abstractions.
- Explain important architectural decisions.
- Do not silently make destructive changes.
- Do not overwrite existing project configuration without inspecting it.
- Keep the implementation modular and documented.

## 2. Existing project environment

The project already exists at:

D:\abacus46-website

It was created using:

npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"

shadcn/ui has already been configured.

Existing configuration:
- Next.js
- TypeScript
- Tailwind CSS v4
- ESLint
- App Router
- src directory
- @/* import alias
- shadcn/ui
- Base UI
- Nova preset
- Lucide icons
- Geist typography

Existing files include:
- src/app/layout.tsx
- src/app/page.tsx
- src/app/globals.css
- src/components/ui/button.tsx
- src/lib/utils.ts

IMPORTANT:
Inspect the existing project before changing anything.

Preserve working configuration and dependencies. Do not recreate the application or unnecessarily replace existing files.

## 3. Company information

Company: Sterling & CO

Business: UK accounting firm providing accounting and business-related services.

Primary market: United Kingdom.

Primary client type: Limited companies.

Geographical coverage: Nationwide UK.

Service delivery: Remote and in-person.

Office address:

Pegasus Court,
Second Floor, Suite 1,
27 Herschel Street,
Slough,
England,
SL1 1PA,
United Kingdom.

Office hours:
Monday–Friday, 9:00 AM–5:00 PM.

The business has approximately 20 years of operating history. The exact establishment year must be verified before publication.

The firm has an ACCA accountant. The firm itself must NOT be described as ACCA-registered or ACCA-accredited.

Use UK English throughout the website.

Do not invent:
- Company registration details.
- Qualifications.
- Professional accreditations.
- Client testimonials.
- Financial performance claims.
- Staff names.
- Client statistics.
- Unsupported specialisations.
- Legal or tax advice.

Use clearly identifiable placeholders wherever information is missing.

## 4. Brand identity and visual direction

Create a complete, premium digital visual identity.

Brand descriptor:

STERLING & CO
ACCOUNTANTS & BUSINESS ADVISORS

Temporary text-based logo until the official logo is supplied.

The logo must be implemented as a reusable component so it can be replaced easily.

Brand personality:
- Professional.
- Established.
- Trustworthy.
- Approachable.
- Modern.
- Premium.

### Colour system

Create two independent theme palettes.

Dark theme:
- Deep navy and charcoal backgrounds.
- Warm white text.
- Muted gold/bronze accents.
- Clearly differentiated card surfaces.
- Accessible borders and interactive states.

Light theme:
- Warm off-white backgrounds.
- Dark navy text.
- Muted gold/bronze accents.
- Carefully differentiated card surfaces.
- Accessible borders and interactive states.

Do not simply invert colours between themes.

All components must adapt correctly:
- Navigation.
- Buttons.
- Forms.
- Cards.
- Tables.
- Dashboard.
- Modals.
- Dropdowns.
- Notifications.
- Footer.

Dark mode is the default.

Visitors must be able to switch to light mode. Remember their preference.

### Typography

Use a premium, contemporary typography system with clear hierarchy.

Use the existing Geist typography where appropriate or introduce a complementary typeface only when justified.

### Animation

Use premium interactive motion:
- Smooth transitions.
- Scroll-based reveals.
- Subtle hover effects.
- Interactive cards.
- Gentle entrance animations.
- Refined navigation transitions.

Respect reduced-motion preferences.

Avoid excessive animation and unnecessary JavaScript.

### Header

Create a sticky transparent-to-solid header.

Requirements:
- Transparent over the homepage hero.
- Transitions to a solid background when scrolling.
- Correct contrast in both themes.
- Responsive navigation.
- Mobile navigation menu.
- Prominent Book a Consultation CTA.

### Homepage hero

Use a split-screen layout.

Left:
- Headline.
- Supporting description.
- Primary CTA: Book a Consultation.
- Secondary CTA: Make an Enquiry.

Right:
- Premium professional photography.
- Custom financial graphics.
- Subtle motion.

Headline:

Clarity in Numbers. Confidence in Business.

Supporting text:

Practical accounting and business support for UK businesses. From everyday financial management to tax and compliance, Sterling & CO helps you stay organised and make informed business decisions.

## 5. Public website structure

Implement the following navigation:

1. Home
2. About Us
3. Our Services
4. Industries
5. Resources / Insights
6. Contact Us
7. Book a Consultation

Create the following routes:

- /
- /about
- /services
- /services/[slug]
- /industries
- /industries/[slug]
- /resources
- /resources/[slug]
- /contact
- /privacy
- /cookies

Booking should initially use a clearly defined placeholder or enquiry-based workflow. Do not invent a booking provider or build an unnecessarily complex booking engine.

## 6. Homepage

Create these sections in this order:

1. Premium split-screen hero.
2. About Sterling & CO.
3. All nine service categories.
4. Industries We Serve.
5. Why Choose Sterling & CO.
6. Latest Resources and Insights.
7. Frequently Asked Questions.
8. Final consultation/enquiry CTA.
9. Comprehensive footer.

Use reusable components.

Make all sections responsive.

Avoid generic template-style design.

## 7. About Us page

Include:

- Company background.
- Business approach.
- Experience.
- Team introduction.
- ACCA-qualified accountant information, using accurate wording.
- Commitment to clients.
- Why businesses choose Sterling & CO.

Use placeholders for staff names, biographies and photographs.

Do not publish unverified information as fact.

## 8. Services

Create a main services page and an individual page for each of the following nine categories.

### Accounting
- Annual accounts.
- Management accounts.

### Advisory
- Advisory.

### Assurance
- Assurance.

### Bookkeeping
- Bookkeeping.

### Company Secretarial
- AML.
- Client onboarding.
- Companies House Verification.

### Consulting & IT
- System setup.
- Training.

### Other Services
- Ad hoc.
- Other.
- Sales.

### Payroll
- Payroll.
- Payroll setup.
- Payroll: P11D.

### Tax & Compliance
- Company secretarial.
- Tax: CGT.
- Tax: Corporation tax.
- Tax: Other.
- Tax: Partnerships.
- Tax: Self assessment.
- VAT.

Preserve all supplied service names.

Do not invent specific service deliverables, qualifications or guarantees.

Each service page should support:
- Introduction.
- Service information.
- Relevant FAQs.
- Consultation CTA.
- Enquiry CTA.
- Related services.
- Relevant resources.

Build reusable page templates.

## 9. Industries

Create a main industries page and individual pages for:

1. Manufacturing.
2. Electricity, Gas, Steam and Air Conditioning.
3. Wholesale and Retail Trade; Repair of Motor Vehicles.
4. Transportation and Storage.
5. Accommodation and Food Services.
6. Real Estate Activities.
7. Human Health and Social Work.
8. Other Service Activities.

These correspond to the selected Companies House SIC sections:

C, D, G, H, I, L, Q and S.

These are section-level classifications, not verified detailed five-digit SIC codes.

Each industry page should include:
- Industry introduction.
- Relevant accounting and business services.
- FAQs.
- Related services.
- Consultation CTA.

Do not claim specialist industry experience unless verified.

## 10. Resources and Insights

Create these categories:

1. Articles.
2. Tax Updates.
3. Business Guides.
4. Company News.
5. Downloads.

Implement:
- Resources listing page.
- Individual resource pages.
- Category filters.
- Search.
- Featured resources.
- Related resources.
- Publication dates.
- Author information.
- Download functionality.

Support two download types:

A. Direct download.

B. Gated download requiring name and email.

Allow administrators to choose the download type for each resource.

Use privacy-conscious handling of submitted information.

Do not create fabricated tax updates or pretend content is legally verified.

## 11. Contact page

Include:
- Office address.
- Interactive map.
- Phone placeholder.
- Email placeholder.
- Office hours.
- General enquiry form.
- Consultation option.
- Remote and in-person meeting information.
- Social media placeholders.

Social platforms:
- LinkedIn.
- Facebook.
- Instagram.
- X.

Store contact details and social links in centralised website settings.

## 12. Enquiry system

Create an enquiry form with these fields:

- Full name.
- Business name.
- Business email.
- Telephone number.
- Type of business.
- Service interested in.
- Brief description of requirements.
- Preferred contact method.

Implement:
- Client-side validation.
- Server-side validation.
- Email validation.
- Phone validation.
- Required-field validation.
- Spam protection.
- Privacy notice.
- Submission confirmation.
- Error handling.

Store enquiries in the database.

Initially, enquiries must be manageable through the admin dashboard.

Do not implement Microsoft 365 enquiry notifications in this initial phase.

### Enquiry statuses

1. New.
2. Assigned.
3. In Progress.
4. Awaiting Client Response.
5. Contacted.
6. Converted.
7. Closed.

### Enquiry management functionality

- View enquiries.
- Search.
- Filter.
- Sort.
- Assign staff.
- Change status.
- Add internal notes.
- Record communication history.
- Set follow-up dates.
- View activity history.
- Track enquiry creation and updates.

Do not expose internal notes to public visitors.

## 13. Admin dashboard

Create a separate protected administration area.

Suggested route:

/admin

Implement role-based permissions.

### Initial roles

1. Super Admin.
2. Administrator.
3. Editor.
4. Enquiry Manager.
5. Viewer.

The initial user expectation is two users per role, approximately ten users in total. Do not enforce this as a hard limit.

### Dashboard modules

1. Overview & Analytics.
2. Enquiry Management.
3. Services Management.
4. Industries Management.
5. Resources & Articles.
6. Media Library.
7. User & Role Management.
8. Website Settings & Audit Logs.

### Dashboard analytics

Display:
- Total enquiries.
- New enquiries.
- Enquiries by status.
- Enquiries by service category.
- Enquiry conversion rate.
- Recent activity.
- Upcoming follow-ups.
- Most viewed services.
- Most viewed resources.

For unavailable analytics data, display a clear empty state rather than fabricated figures.

### Content management

Administrators must be able to:
- Create content.
- Edit content.
- Save drafts.
- Submit for review.
- Publish approved content.
- Schedule publication where supported.
- Upload images.
- Manage downloadable files.
- Edit page metadata.
- Manage FAQs.

Content workflow:

Draft → Review → Published.

Record:
- Author.
- Approver.
- Creation date.
- Modification date.
- Publication date.
- Revision history.

### User management

Implement:
- Create users.
- Edit users.
- Deactivate users.
- Assign roles.
- Manage permissions.

Implement the permission model on the server, not merely through hidden frontend elements.

## 14. Authentication and authorisation

Use Supabase Auth.

Support the intended authentication architecture:
- Email and password.
- Microsoft Entra ID sign-in.

Microsoft authentication requires configuration and credentials. Implement the integration only when the necessary configuration is available.

Never expose secrets in frontend code.

Implement:
- Protected routes.
- Server-side permission checks.
- Secure session handling.
- Password recovery.
- Role-based authorisation.
- Appropriate account deactivation behaviour.

Do not rely on client-side route protection alone.

## 15. Database architecture

Use PostgreSQL through Supabase.

Design a structured relational database.

Potential entities include:
- users/profiles.
- roles.
- permissions.
- enquiries.
- enquiry notes.
- enquiry activity.
- follow-ups.
- services.
- service categories.
- industries.
- resources.
- resource categories.
- downloads.
- media assets.
- FAQs.
- website settings.
- audit logs.

Use proper relationships, constraints, indexes and timestamps.

Create database migrations or reproducible SQL scripts.

Use Row Level Security where appropriate.

Do not store sensitive information unnecessarily.

## 16. Technical implementation standards

Use:
- Next.js App Router.
- TypeScript strict mode.
- Server Components by default.
- Client Components only when required.
- Reusable UI components.
- Centralised validation.
- Consistent error handling.
- Modular service and database layers.
- Clear naming conventions.
- Accessible semantic HTML.

Avoid:
- Excessive dependencies.
- Duplicated components.
- Unnecessary client-side JavaScript.
- Hardcoded secrets.
- Fake API responses presented as real data.
- Placeholder buttons that do nothing.
- Unprotected administrative operations.

## 17. Future-phase boundaries

Do not expand the initial implementation into these features without approval:

- n8n automation.
- Karbon integration.
- Dext integration.
- Microsoft 365 enquiry notifications.
- Advanced analytics provider.
- External booking provider.
- Advanced SEO campaign tooling.
- Advanced compliance configuration.
- Advanced backup and disaster-recovery infrastructure.

Design the architecture so these can be added later.

Essential baseline security, validation, accessibility and data protection must still be implemented from the beginning.

## 18. Development sequence

Work in controlled phases.

### Phase 1 — Project inspection and planning
- Inspect existing files.
- Review dependencies.
- Identify existing configuration.
- Prepare an implementation plan.
- Identify missing credentials and configuration.
- Do not overwrite working project files.

### Phase 2 — Design foundation
- Implement theme system.
- Establish design tokens.
- Configure typography.
- Build shared layout components.
- Build responsive navigation.
- Build footer.
- Build reusable buttons, cards and forms.

### Phase 3 — Public website
- Homepage.
- About page.
- Services overview.
- Nine service pages.
- Industries overview.
- Eight industry pages.
- Resources.
- Contact.
- Legal placeholder pages.

### Phase 4 — Database and authentication
- Supabase configuration.
- Database schema.
- Migrations.
- Authentication.
- Role and permission model.
- Protected administration routes.

### Phase 5 — Admin dashboard
- Overview.
- Enquiries.
- Services.
- Industries.
- Resources.
- Media library.
- User management.
- Settings.
- Audit logs.

### Phase 6 — Enquiry workflow
- Public enquiry form.
- Database submission.
- Admin enquiry management.
- Status updates.
- Assignment.
- Notes.
- Follow-ups.
- Activity history.

### Phase 7 — Quality assurance
- Responsive testing.
- Theme testing.
- Form testing.
- Permission testing.
- Error handling.
- Accessibility checks.
- Performance checks.
- Build and lint checks.

## 19. Environment configuration

Create an appropriate `.env.example`.

Document required variables.

Never commit actual credentials.

If Supabase or Microsoft credentials are unavailable:
- Build the appropriate integration structure.
- Document the required configuration.
- Do not invent credentials.
- Do not falsely claim an integration is operational.

## 20. Acceptance criteria

The project is not complete merely because the homepage looks good.

The following must work:

- All public navigation links.
- All service pages.
- All industry pages.
- Resources listing and detail pages.
- Theme switching.
- Mobile navigation.
- Enquiry submission.
- Database persistence.
- Protected admin access.
- Role-based permissions.
- Content creation and publishing workflow.
- Resource uploads and downloads.
- Enquiry management.
- Search and filtering.
- Error and empty states.

The application must pass:
- TypeScript checks.
- ESLint.
- Production build.
- Core functional tests.

Do not mark features as completed unless they have actually been implemented and tested.

## 21. Agent working instructions

Start by inspecting the existing project.

Then provide:
1. Current project assessment.
2. Proposed folder structure.
3. Required dependencies.
4. Database design.
5. Implementation sequence.
6. External configuration requirements.
7. Potential risks.

After the assessment, proceed with the implementation in controlled phases.

Do not stop at producing mockups or static screens. Implement real functionality where configuration permits.

Maintain a clear record of:
- Files created.
- Files modified.
- Dependencies installed.
- Database migrations.
- Features completed.
- Tests performed.
- Outstanding configuration.
- Known limitations.

If an important business decision or credential is missing, use a clearly labelled placeholder and continue with independent work.

Never invent business information or report incomplete work as finished.