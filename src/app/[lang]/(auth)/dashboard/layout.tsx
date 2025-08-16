interface DashboardLayoutProps {
  children: React.ReactNode;
  analytics: React.ReactNode; // @analytics slot
  content: React.ReactNode; // @content slot
  params: Promise<{ lang: string }>;
}

export default async function DashboardLayout({
  children,
  analytics,
  content,
  params,
}: DashboardLayoutProps) {
  const { lang } = await params;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b p-4">
        <h1 className="text-2xl font-bold text-blue-800">Dashboard ({lang})</h1>
      </header>

      <div className="flex h-[calc(100vh-80px)]">
        {/* Fixed Analytics Sidebar - Always shows */}
        <aside className="w-1/4 bg-white border-r p-4">
          <h2 className="text-lg font-semibold mb-4 text-blue-800">
            Analytics
          </h2>
          {analytics}
        </aside>

        {/* Dynamic Content Area - Changes based on role */}
        <main className="flex-1 p-6">{content}</main>
      </div>

      {/* Fallback for any direct dashboard access */}
      <div className="hidden">{children}</div>
    </div>
  );
}
