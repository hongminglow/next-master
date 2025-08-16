import Link from "next/link";

const roleContent = {
  admin: {
    title: "Admin Dashboard",
    color: "bg-red-50 border-red-200 text-red-800",
    features: [
      "User Management",
      "System Settings",
      "Analytics Reports",
      "Security Logs",
    ],
  },
  manager: {
    title: "Manager Dashboard",
    color: "bg-blue-50 border-blue-200 text-blue-800",
    features: [
      "Team Overview",
      "Performance Reports",
      "Resource Planning",
      "Budget Management",
    ],
  },
  user: {
    title: "User Dashboard",
    color: "bg-green-50 border-green-200 text-green-800",
    features: [
      "My Profile",
      "My Orders",
      "Account Settings",
      "Support Tickets",
    ],
  },
};

// Simulate getting user role (in real app, this would come from auth)
function getUserRole(): "admin" | "user" | "manager" {
  // Hardcoded for demo - you can change this to test different roles
  return "admin"; // Change to 'user' or 'manager' to see different content
}

export default function ContentSlot() {
  const userRole = getUserRole();
  const content = roleContent[userRole];

  return (
    <div>
      <div className={`p-4 rounded-lg border-2 ${content.color} mb-6`}>
        <h2 className="text-2xl font-bold mb-2">{content.title}</h2>
        <p className="opacity-80">Role-based content for {userRole} users</p>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        {content.features.map((feature, index) => (
          <div key={index} className="p-4 bg-white rounded-lg shadow-sm border">
            <h3 className="font-medium text-blue-800">{feature}</h3>
            <p className="text-sm text-gray-600 mt-1">
              {userRole} specific functionality
            </p>
          </div>
        ))}
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-lg font-semibold mb-4 text-blue-800">Navigation</h3>
        <div className="space-y-2">
          <Link
            href="/en/dashboard/reports"
            className="block p-2 hover:bg-gray-50 rounded text-blue-800"
          >
            📊 Reports (Role: {userRole})
          </Link>
          <Link
            href="/en/dashboard/settings"
            className="block p-2 hover:bg-gray-50 rounded text-blue-800"
          >
            ⚙️ Settings (Role: {userRole})
          </Link>
          <Link
            href="/"
            className="block p-2 hover:bg-gray-50 rounded text-blue-600"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
