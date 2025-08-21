// Deutsch/English: Unit-Tests für RBAC-Helper

import { assertRole, hasAnyRole, hasRole } from "@/lib/rbac";

describe("RBAC helpers", () => {
	it("hasRole works", () => {
		expect(hasRole("mitarbeiter", "mitarbeiter")).toBe(true);
		expect(hasRole("mitarbeiter", "admin")).toBe(false);
	});

	it("hasAnyRole works", () => {
		expect(hasAnyRole("fuehrungskraft", ["mitarbeiter", "fuehrungskraft"]))
			.toBe(true);
		expect(hasAnyRole("mitarbeiter", ["admin"]))
			.toBe(false);
	});

	it("assertRole returns error when not allowed", () => {
		const res = assertRole("mitarbeiter", ["fuehrungskraft"]);
		expect(res.allowed).toBe(false);
		expect(res.error).toBe("INSUFFICIENT_PERMISSIONS");
	});
});



