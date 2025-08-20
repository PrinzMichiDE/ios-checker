"use client";

// Deutsch/English: Moderne Navigation-Komponente mit rollenbasierter Anzeige und Dropdown-Menüs
// English: Modern navigation component with role-based display and dropdown menus

import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { 
  HomeIcon, 
  DocumentTextIcon, 
  ChartBarIcon, 
  ShieldCheckIcon, 
  DocumentDuplicateIcon,
  BookOpenIcon,
  CodeBracketIcon,
  ChevronDownIcon,
  Bars3Icon,
  XMarkIcon,
  UserCircleIcon,
  Cog6ToothIcon,
  ArrowRightOnRectangleIcon
} from "@heroicons/react/24/outline";

type PageAccessItem = { path: string; roles: string[] };

export default function Navigation() {
  const { data: session } = useSession();
  const pathname = usePathname();
  const [access, setAccess] = useState<Record<string, string[]>>({});
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  // Benutzerrolle aus der Session extrahieren
  const userRole = session?.user?.role || "mitarbeiter";

  // PageAccess aus API laden
  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/admin/page-access", { cache: "no-store" });
        const data = await res.json();
        const map: Record<string, string[]> = {};
        (data?.data || []).forEach((it: PageAccessItem) => { map[it.path] = it.roles; });
        setAccess(map);
      } catch { /* ignore */ }
    })();
  }, []);

  // Rollen- und Access-basierte Navigation
  const getNavigationItems = () => {
    const baseItems = [
      {
        name: "Quiz",
        href: "/quiz",
        icon: DocumentTextIcon,
        roles: ["mitarbeiter", "fuehrungskraft", "iso-auditor", "admin"],
        description: "Wissens-Check durchführen"
      }
    ];

    // Führungskräfte und ISO-Auditoren haben Zugriff auf das Dashboard
    if (["fuehrungskraft", "iso-auditor", "admin"].includes(userRole)) {
      baseItems.push({
        name: "Dashboard",
        href: "/dashboard",
        icon: ChartBarIcon,
        roles: ["fuehrungskraft", "iso-auditor", "admin"],
        description: "Übersicht und Statistiken"
      });
    }

    // Nur ISO-Auditoren haben Zugriff auf Audit und Reports
    if (userRole === "iso-auditor") {
      baseItems.push(
        {
          name: "Audit",
          href: "/audit",
          icon: ShieldCheckIcon,
          roles: ["iso-auditor"],
          description: "ISO-Audits durchführen"
        },
        {
          name: "Reports",
          href: "/reports",
          icon: DocumentDuplicateIcon,
          roles: ["iso-auditor"],
          description: "Compliance-Berichte"
        }
      );
    }

    // Admin-Bereich
    if (userRole === "admin") {
      baseItems.push({ 
        name: "Administration", 
        href: "/admin", 
        icon: ShieldCheckIcon, 
        roles: ["admin"],
        description: "System verwalten"
      });
    }

    // Dokumentation für alle Benutzer
    baseItems.push(
      {
        name: "Dokumentation",
        href: "/docs",
        icon: BookOpenIcon,
        roles: ["mitarbeiter", "fuehrungskraft", "iso-auditor", "admin"],
        description: "Anleitungen und Guides"
      },
      {
        name: "API Docs",
        href: "/api-docs",
        icon: CodeBracketIcon,
        roles: ["mitarbeiter", "fuehrungskraft", "iso-auditor", "admin"],
        description: "API-Referenz"
      }
    );

    // Access-Filter: Wenn es für den Pfad eine Access-Liste gibt, dann muss die Rolle enthalten sein
    const filtered = baseItems.filter((item) => {
      if (!item.roles.includes(userRole)) return false;
      const allowed = access[item.href];
      if (Array.isArray(allowed) && allowed.length > 0) {
        return allowed.includes(userRole);
      }
      return true;
    });

    return filtered;
  };

  // Rollen-Labels
  const getRoleLabel = (role: string) => {
    const roleLabels: Record<string, string> = {
      mitarbeiter: "Mitarbeiter",
      fuehrungskraft: "Führungskraft",
      "iso-auditor": "ISO-Auditor",
      admin: "Administrator",
    };
    return roleLabels[role] || role;
  };

  // Rollen-Farben
  const getRoleColor = (role: string) => {
    const roleColors: Record<string, string> = {
      mitarbeiter: "bg-blue-100 text-blue-800 border-blue-200",
      fuehrungskraft: "bg-green-100 text-green-800 border-green-200",
      "iso-auditor": "bg-purple-100 text-purple-800 border-purple-200",
      admin: "bg-red-100 text-red-800 border-red-200",
    };
    return roleColors[role] || "bg-gray-100 text-gray-800 border-gray-200";
  };

  // Rollen-Icons
  const getRoleIcon = (role: string) => {
    const roleIcons: Record<string, string> = {
      mitarbeiter: "👤",
      fuehrungskraft: "👔",
      "iso-auditor": "🔍",
      admin: "⚡",
    };
    return roleIcons[role] || "👤";
  };

  if (!session) return null;

  const navigationItems = getNavigationItems();

  return (
    <nav className="bg-white shadow-lg border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo und Hauptnavigation */}
          <div className="flex items-center">
            {/* Logo */}
            <Link href="/dashboard" className="flex items-center space-x-3 group">
              <div className="relative">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300">
                  <HomeIcon className="h-6 w-6 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white animate-pulse"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                  ISO-Check
                </span>
                <span className="text-xs text-gray-500 -mt-1">Wissens-Management</span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:ml-10 lg:flex lg:space-x-1">
              {navigationItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`group relative inline-flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? "bg-blue-50 text-blue-700 border border-blue-200 shadow-sm"
                        : "text-gray-600 hover:text-gray-900 hover:bg-gray-50 border border-transparent hover:border-gray-200"
                    }`}
                  >
                    <item.icon className={`h-4 w-4 mr-2 transition-transform group-hover:scale-110 ${
                      isActive ? "text-blue-600" : "text-gray-400 group-hover:text-gray-600"
                    }`} />
                    {item.name}
                    
                    {/* Tooltip */}
                    <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50">
                      {item.description}
                      <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Benutzer-Menü */}
          <div className="flex items-center space-x-4">
            {/* Benutzerrolle - Desktop */}
            <div className="hidden md:flex items-center space-x-2">
              <span className="text-sm text-gray-500">Rolle:</span>
              <div className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium border ${getRoleColor(userRole)}`}>
                <span className="mr-1.5">{getRoleIcon(userRole)}</span>
                {getRoleLabel(userRole)}
              </div>
            </div>

            {/* Benutzer-Dropdown */}
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                  <UserCircleIcon className="h-5 w-5 text-white" />
                </div>
                <div className="hidden md:block text-left">
                  <div className="text-sm font-medium text-gray-900">
                    {session.user?.name || "Unbekannt"}
                  </div>
                  <div className="text-xs text-gray-500">
                    {session.user?.email || "keine E-Mail"}
                  </div>
                </div>
                <ChevronDownIcon className={`h-4 w-4 text-gray-400 transition-transform duration-200 ${
                  userMenuOpen ? 'rotate-180' : ''
                }`} />
              </button>

              {/* Dropdown-Menü */}
              {userMenuOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                  <div className="px-4 py-3 border-b border-gray-100">
                    <div className="text-sm font-medium text-gray-900">
                      {session.user?.name || "Unbekannt"}
                    </div>
                    <div className="text-xs text-gray-500">
                      {session.user?.email || "keine E-Mail"}
                    </div>
                    <div className="mt-2">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getRoleColor(userRole)}`}>
                        <span className="mr-1">{getRoleIcon(userRole)}</span>
                        {getRoleLabel(userRole)}
                      </span>
                    </div>
                  </div>
                  
                  <div className="py-1">
                    <Link
                      href="/profile"
                      className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors duration-150"
                    >
                      <UserCircleIcon className="h-4 w-4 mr-3 text-gray-400" />
                      Profil bearbeiten
                    </Link>
                    <Link
                      href="/settings"
                      className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors duration-150"
                    >
                      <Cog6ToothIcon className="h-4 w-4 mr-3 text-gray-400" />
                      Einstellungen
                    </Link>
                  </div>
                  
                  <div className="border-t border-gray-100 pt-1">
                    <button
                      onClick={() => signOut({ callbackUrl: "/login" })}
                      className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors duration-150"
                    >
                      <ArrowRightOnRectangleIcon className="h-4 w-4 mr-3" />
                      Abmelden
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden inline-flex items-center justify-center p-2 rounded-lg text-gray-400 hover:text-gray-500 hover:bg-gray-100 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              {mobileMenuOpen ? (
                <XMarkIcon className="h-6 w-6" />
              ) : (
                <Bars3Icon className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-gray-200 bg-gray-50">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {/* Mobile Benutzerinfo */}
              <div className="px-3 py-3 bg-white rounded-lg mb-3">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                    <UserCircleIcon className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-gray-900">
                      {session.user?.name || "Unbekannt"}
                    </div>
                    <div className="text-xs text-gray-500">
                      {session.user?.email || "keine E-Mail"}
                    </div>
                    <div className="mt-1">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getRoleColor(userRole)}`}>
                        <span className="mr-1">{getRoleIcon(userRole)}</span>
                        {getRoleLabel(userRole)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Mobile Navigation Links */}
              {navigationItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block px-3 py-3 rounded-lg text-base font-medium transition-colors duration-200 ${
                      isActive
                        ? "bg-blue-50 text-blue-700 border border-blue-200"
                        : "text-gray-600 hover:text-gray-900 hover:bg-white border border-transparent hover:border-gray-200"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <item.icon className={`h-5 w-5 mr-3 ${
                          isActive ? "text-blue-600" : "text-gray-400"
                        }`} />
                        <span>{item.name}</span>
                      </div>
                      <div className="text-xs text-gray-400">
                        {item.description}
                      </div>
                    </div>
                  </Link>
                );
              })}

              {/* Mobile Abmelden */}
              <div className="pt-2">
                <button
                  onClick={() => signOut({ callbackUrl: "/login" })}
                  className="w-full flex items-center justify-center px-3 py-3 border border-red-200 text-red-600 rounded-lg hover:bg-red-50 transition-colors duration-200"
                >
                  <ArrowRightOnRectangleIcon className="h-5 w-5 mr-2" />
                  Abmelden
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Click outside to close dropdowns */}
      {(userMenuOpen || mobileMenuOpen) && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => {
            setUserMenuOpen(false);
            setMobileMenuOpen(false);
          }}
        />
      )}
    </nav>
  );
}
