export type UserRole = "admin" | "manager" | "reception" | "tailor";

export interface StaffSession {
  userId: string;
  email: string;
  fullName: string;
  role: UserRole;
}

const ROUTE_ROLE_MAP: Array<{ prefix: string; roles: UserRole[] }> = [
  { prefix: "/erp/settings", roles: ["admin"] },
  { prefix: "/erp/staff", roles: ["admin", "manager"] },
  { prefix: "/erp/reports", roles: ["admin", "manager"] },
  { prefix: "/erp/procurement", roles: ["admin", "manager"] },
  { prefix: "/erp/inventory", roles: ["admin", "manager", "reception"] },
  { prefix: "/erp/bookings", roles: ["admin", "manager", "reception"] },
  { prefix: "/erp/orders", roles: ["admin", "manager", "reception", "tailor"] },
  { prefix: "/erp/customers", roles: ["admin", "manager", "reception"] },
  { prefix: "/erp/production", roles: ["admin", "manager", "reception", "tailor"] },
  { prefix: "/erp/dashboard", roles: ["admin", "manager", "reception", "tailor"] },
];

export function canAccessRoute(role: UserRole, pathname: string): boolean {
  const rule = ROUTE_ROLE_MAP.find((r) => pathname.startsWith(r.prefix));
  if (!rule) return true;
  return rule.roles.includes(role);
}
