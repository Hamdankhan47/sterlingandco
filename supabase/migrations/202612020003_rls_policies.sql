create or replace function public.has_permission(permission_key text)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles p
    join public.user_roles ur on ur.user_id = p.id
    join public.role_permissions rp on rp.role_id = ur.role_id
    join public.permissions perm on perm.id = rp.permission_id
    where p.id = auth.uid()
      and p.is_active = true
      and perm.key = permission_key
  );
$$;

create policy "Published services are public"
on public.services for select
to anon, authenticated
using (status = 'published');

create policy "Published industries are public"
on public.industries for select
to anon, authenticated
using (status = 'published');

create policy "Published resources are public"
on public.resources for select
to anon, authenticated
using (status = 'published');

create policy "Published FAQs are public"
on public.faqs for select
to anon, authenticated
using (is_published = true);

create policy "Public website settings are readable"
on public.website_settings for select
to anon, authenticated
using (true);

create policy "Users can read their profile"
on public.profiles for select
to authenticated
using (id = auth.uid());

create policy "Enquiry managers can view enquiries"
on public.enquiries for select
to authenticated
using (public.has_permission('enquiries.view') or public.has_permission('enquiries.manage'));

create policy "Enquiry managers can update enquiries"
on public.enquiries for update
to authenticated
using (public.has_permission('enquiries.manage'))
with check (public.has_permission('enquiries.manage'));

create policy "Authors and editors can view content"
on public.services for select
to authenticated
using (public.has_permission('content.view'));

create policy "Content editors can manage services"
on public.services for all
to authenticated
using (public.has_permission('content.edit'))
with check (public.has_permission('content.edit'));

create policy "Content editors can manage industries"
on public.industries for all
to authenticated
using (public.has_permission('content.edit'))
with check (public.has_permission('content.edit'));

create policy "Content editors can manage resources"
on public.resources for all
to authenticated
using (public.has_permission('content.edit'))
with check (public.has_permission('content.edit'));

create policy "Media managers can manage media"
on public.media_assets for all
to authenticated
using (public.has_permission('media.manage'))
with check (public.has_permission('media.manage'));

create policy "User administrators can view profiles"
on public.profiles for select
to authenticated
using (public.has_permission('users.manage') or id = auth.uid());

create policy "User administrators can manage profiles"
on public.profiles for update
to authenticated
using (public.has_permission('users.manage'))
with check (public.has_permission('users.manage'));

create policy "Settings administrators can manage settings"
on public.website_settings for all
to authenticated
using (public.has_permission('settings.manage'))
with check (public.has_permission('settings.manage'));

create policy "Audit viewers can read audit logs"
on public.audit_logs for select
to authenticated
using (public.has_permission('audit.view'));

create policy "Enquiry managers can read notes"
on public.enquiry_notes for select
to authenticated
using (public.has_permission('enquiries.view') or public.has_permission('enquiries.manage'));

create policy "Enquiry managers can manage notes"
on public.enquiry_notes for all
to authenticated
using (public.has_permission('enquiries.manage'))
with check (public.has_permission('enquiries.manage'));

create policy "Enquiry managers can read activity"
on public.enquiry_activities for select
to authenticated
using (public.has_permission('enquiries.view') or public.has_permission('enquiries.manage'));

create policy "Enquiry managers can create activity"
on public.enquiry_activities for insert
to authenticated
with check (public.has_permission('enquiries.manage'));
