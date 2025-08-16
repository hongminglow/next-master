export default function Dashboard() {
  return (
    <div className="p-4 bg-blue-50 rounded-lg border-2 border-blue-200">
      <h2 className="text-lg font-semibold text-blue-800">
        Welcome to Dashboard
      </h2>
      <p className="text-blue-600 mt-1">
        This page is only shown when accessing /dashboard directly. The parallel
        routes (@analytics and @content) handle the main UI.
      </p>
      <p className="text-sm text-blue-500 mt-2">
        Navigate to specific sections like reports or settings to see role-based
        content.
      </p>
    </div>
  );
}
