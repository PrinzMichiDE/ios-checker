"use client";

// Deutsch: Moderne Admin-Übersicht mit AdminShell
// English: Modern admin overview using AdminShell

import AdminShell from "@/components/admin/AdminShell";
import UsersManager from "@/components/admin/UsersManager";
import RolesManager from "@/components/admin/RolesManager";
import AccessManager from "@/components/admin/AccessManager";
import SamlManager from "@/components/admin/SamlManager";
import GroupsManager from "@/components/admin/GroupsManager";
import CatalogManager from "@/components/admin/CatalogManager";

export default function AdminPage() {
	return (
		<AdminShell
			initial='overview'
			sections={{
				overview: { title: 'Übersicht', description: 'Schnellzugriff auf alle Administrationsthemen', content: null },
				catalog: { title: 'Fragenkatalog', description: 'Fragen hinzufügen, bearbeiten, suchen und löschen', content: <CatalogManager /> },
				users: { title: 'Benutzer', description: 'Anlegen, Rolle ändern, Passwort zurücksetzen, löschen', content: <UsersManager /> },
				roles: { title: 'Rollen', description: 'Rollen verwalten und Nutzern/Gruppen zuweisen', content: <RolesManager /> },
				groups: { title: 'Gruppen', description: 'Gruppen anlegen, Mitglieder verwalten', content: <GroupsManager /> },
				access: { title: 'Seitenrechte', description: 'Pfadbasierte Zugriffsrechte per Rollen konfigurieren', content: <AccessManager /> },
				saml: { title: 'SAML', description: 'SAML-Konfiguration und Gruppen-Sync', content: <SamlManager /> }
			}}
		/>
	);
}


