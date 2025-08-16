function getUserRole(): "admin" | "user" | "manager" {
  return "admin"; // Same role logic as parent
}

export default function ReportsContent() {
  const userRole = getUserRole();

  const roleReports = {
    admin: [
      "System Reports",
      "User Analytics",
      "Security Audit",
      "Performance Metrics",
    ],
    manager: [
      "Team Reports",
      "Budget Analysis",
      "Project Status",
      "Resource Usage",
    ],
    user: ["My Activity", "Personal Stats", "Usage History", "Account Summary"],
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4 text-blue-800">
        Reports - {userRole.toUpperCase()}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {roleReports[userRole].map((report, index) => (
          <div key={index} className="p-4 bg-white rounded-lg shadow-sm border">
            <h3 className="font-medium text-blue-800">{report}</h3>
            <p className="text-sm text-gray-600 mt-2 ">
              Detailed {report.toLowerCase()} for {userRole} role
            </p>
            <button className="mt-3 px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700">
              View Report
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
