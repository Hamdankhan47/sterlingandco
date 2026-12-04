export const roleNames = [
  "super_admin",
  "administrator",
  "editor",
  "enquiry_manager",
  "viewer",
] as const;

export const permissions = [
  "enquiries.view",
  "enquiries.manage",
  "content.view",
  "content.create",
  "content.edit",
  "content.publish",
  "media.manage",
  "users.manage",
  "settings.manage",
  "audit.view",
] as const;

export type RoleName = (typeof roleNames)[number];
export type Permission = (typeof permissions)[number];

export function isPermission(value: string): value is Permission {
  return permissions.some((permission) => permission === value);
}
