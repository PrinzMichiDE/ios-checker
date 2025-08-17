import { redirect } from "next/navigation";

// Deutsch/English: Startseite mit Weiterleitung zur Login-Seite
export default function HomePage() {
  // Automatische Weiterleitung zur Login-Seite
  redirect("/login");
}
