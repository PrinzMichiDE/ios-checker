import Navigation from "@/components/layout/Navigation";

// Deutsch/English: Layout für authentifizierte Bereiche mit Navigation
export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <main className="pt-16">
        {children}
      </main>
    </div>
  );
}

