"use client";

// Deutsch/English: Navigation-Komponente mit rollenbasierter Anzeige
// English: Navigation component with role-based display

import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  HomeIcon, 
  DocumentTextIcon, 
  ChartBarIcon, 
  ShieldCheckIcon, 
  DocumentDuplicateIcon,
  BookOpenIcon,
  CodeBracketIcon
} from "@heroicons/react/24/outline";

export default function Navigation() {
  const { data: session } = useSession();
  const pathname = usePathname();

  // Benutzerrolle aus der Session extrahieren
  const userRole = session?.user?.role || "mitarbeiter";

  // Rollen-basierte Navigation
  const getNavigationItems = () => {
    const baseItems = [
      {
        name: "Quiz",
        href: "/quiz",
        icon: DocumentTextIcon,
        roles: ["mitarbeiter", "fuehrungskraft", "iso-auditor"]
      }
    ];

    // Führungskräfte und ISO-Auditoren haben Zugriff auf das Dashboard
    if (["fuehrungskraft", "iso-auditor"].includes(userRole)) {
      baseItems.push({
        name: "Dashboard",
        href: "/dashboard",
        icon: ChartBarIcon,
        roles: ["fuehrungskraft", "iso-auditor"]
      });
    }

    // Nur ISO-Auditoren haben Zugriff auf Audit und Reports
    if (userRole === "iso-auditor") {
      baseItems.push(
        {
          name: "Audit",
          href: "/audit",
          icon: ShieldCheckIcon,
          roles: ["iso-auditor"]
        },
        {
          name: "Reports",
          href: "/reports",
          icon: DocumentDuplicateIcon,
          roles: ["iso-auditor"]
        }
      );
    }

    // Dokumentation für alle Benutzer
    baseItems.push(
      {
        name: "Dokumentation",
        href: "/docs",
        icon: BookOpenIcon,
        roles: ["mitarbeiter", "fuehrungskraft", "iso-auditor"]
      },
      {
        name: "API Docs",
        href: "/api-docs",
        icon: CodeBracketIcon,
        roles: ["mitarbeiter", "fuehrungskraft", "iso-auditor"]
      }
    );

    return baseItems;
  };

  // Rollen-Labels
  const getRoleLabel = (role: string) => {
    const roleLabels: Record<string, string> = {
      mitarbeiter: "Mitarbeiter",
      fuehrungskraft: "Führungskraft",
      "iso-auditor": "ISO-Auditor"
    };
    return roleLabels[role] || role;
  };

  // Rollen-Farben
  const getRoleColor = (role: string) => {
    const roleColors: Record<string, string> = {
      mitarbeiter: "bg-blue-100 text-blue-800",
      fuehrungskraft: "bg-green-100 text-green-800",
      "iso-auditor": "bg-purple-100 text-purple-800"
    };
    return roleColors[role] || "bg-gray-100 text-gray-800";
  };

  if (!session) return null;

  const navigationItems = getNavigationItems();

  return (
    <nav className="bg-white shadow-lg border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo und Hauptnavigation */}
          <div className="flex items-center">
            {/* Logo */}
            <Link href="/dashboard" className="flex items-center space-x-2">
              <HomeIcon className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-bold text-gray-900">ISO-Check</span>
            </Link>

            {/* Navigation Links */}
            <div className="hidden md:ml-8 md:flex md:space-x-4">
              {navigationItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`inline-flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-blue-100 text-blue-700 border-b-2 border-blue-600"
                        : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                    }`}
                  >
                    <item.icon className="h-4 w-4 mr-2" />
                    {item.name}
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Benutzer-Menü */}
          <div className="flex items-center space-x-4">
            {/* Benutzerrolle */}
            <div className="hidden md:flex items-center space-x-2">
              <span className="text-sm text-gray-600">Rolle:</span>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRoleColor(userRole)}`}>
                {getRoleLabel(userRole)}
              </span>
            </div>

            {/* Benutzername */}
            <div className="hidden md:flex items-center space-x-2">
              <span className="text-sm text-gray-600">Benutzer:</span>
              <span className="text-sm font-medium text-gray-900">
                {session.user?.name || "Unbekannt"}
              </span>
            </div>

            {/* Abmelden-Button */}
            <button
              onClick={() => signOut({ callbackUrl: "/login" })}
              className="inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors"
            >
              <svg className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              Abmelden
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navigationItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`block px-3 py-2 rounded-md text-base font-medium ${
                    isActive
                      ? "bg-blue-100 text-blue-700"
                      : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                  }`}
                >
                  <div className="flex items-center">
                    <item.icon className="h-5 w-5 mr-3" />
                    {item.name}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}
