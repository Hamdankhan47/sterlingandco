insert into public.roles (name) values
  ('super_admin'),
  ('administrator'),
  ('editor'),
  ('enquiry_manager'),
  ('viewer')
on conflict (name) do nothing;

insert into public.permissions (key, description) values
  ('enquiries.view', 'View enquiries'),
  ('enquiries.manage', 'Assign enquiries and change status'),
  ('content.view', 'View draft and review content'),
  ('content.create', 'Create content'),
  ('content.edit', 'Edit content'),
  ('content.publish', 'Approve and publish content'),
  ('media.manage', 'Upload and manage media'),
  ('users.manage', 'Create users and assign roles'),
  ('settings.manage', 'Manage website settings'),
  ('audit.view', 'View audit logs')
on conflict (key) do nothing;

insert into public.service_categories (name, slug, description, sort_order) values
  ('Accounting', 'accounting', 'Annual accounts and management accounts.', 1),
  ('Advisory', 'advisory', 'Advisory.', 2),
  ('Assurance', 'assurance', 'Assurance.', 3),
  ('Bookkeeping', 'bookkeeping', 'Bookkeeping.', 4),
  ('Company Secretarial', 'company-secretarial', 'AML, client onboarding and Companies House Verification.', 5),
  ('Consulting & IT', 'consulting-and-it', 'System setup and training.', 6),
  ('Other Services', 'other-services', 'Ad hoc, other and sales.', 7),
  ('Payroll', 'payroll', 'Payroll, payroll setup and P11D.', 8),
  ('Tax & Compliance', 'tax-and-compliance', 'Tax and statutory support.', 9)
on conflict (slug) do nothing;

insert into public.resource_categories (name, slug) values
  ('Articles', 'articles'),
  ('Tax Updates', 'tax-updates'),
  ('Business Guides', 'business-guides'),
  ('Company News', 'company-news'),
  ('Downloads', 'downloads')
on conflict (slug) do nothing;

insert into public.role_permissions (role_id, permission_id)
select r.id, p.id
from public.roles r
cross join public.permissions p
where
  (r.name = 'super_admin')
  or (r.name = 'administrator')
  or (r.name = 'editor' and p.key in ('content.view', 'content.create', 'content.edit', 'media.manage'))
  or (r.name = 'enquiry_manager' and p.key in ('enquiries.view', 'enquiries.manage'))
  or (r.name = 'viewer' and p.key in ('enquiries.view', 'content.view', 'audit.view'))
on conflict do nothing;
