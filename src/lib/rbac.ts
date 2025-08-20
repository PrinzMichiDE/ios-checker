// Deutsch: RBAC-Helfer für konsistente Rollenprüfungen
// English: RBAC helpers for consistent role checks

export type UserRole = "mitarbeiter" | "fuehrungskraft" | "iso-auditor" | "admin";

export function hasRole(userRole: string | undefined | null, requiredRole: UserRole): boolean {
	if (!userRole) return false;
	return userRole === requiredRole;
}

export function hasAnyRole(userRole: string | undefined | null, roles: UserRole[]): boolean {
	if (!userRole) return false;
	return roles.includes(userRole as UserRole);
}

export function assertRole(userRole: string | undefined | null, roles: UserRole[]): { allowed: boolean; error?: string } {
	const allowed = hasAnyRole(userRole, roles);
	return allowed ? { allowed } : { allowed, error: "INSUFFICIENT_PERMISSIONS" };
}

// Deutsch: Seitenzugriff prüfen (PageAccess), vorzugsweise in Middleware/Guard verwenden
// English: Check page access (PageAccess), preferably via middleware/guard
export function canAccessPath(userRoles: string[] | undefined | null, allowedRoles: UserRole[]): boolean {
	if (!userRoles || userRoles.length === 0) return false;
	return userRoles.some((r) => allowedRoles.includes(r as UserRole));
}


