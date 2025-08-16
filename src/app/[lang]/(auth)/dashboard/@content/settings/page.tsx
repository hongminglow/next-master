function getUserRole(): "admin" | "user" | "manager" {
  return "admin"; // Same role logic as parent
}

export default function SettingsContent() {
  const userRole = getUserRole();

  const roleSettings = {
    admin: [
      { name: "System Configuration", desc: "Configure system-wide settings" },
      { name: "User Permissions", desc: "Manage user roles and permissions" },
      { name: "Security Settings", desc: "Configure security policies" },
      { name: "Backup Settings", desc: "Configure data backup policies" },
    ],
    manager: [
      { name: "Team Settings", desc: "Configure team preferences" },
      { name: "Project Settings", desc: "Manage project configurations" },
      { name: "Notification Settings", desc: "Configure team notifications" },
      { name: "Resource Settings", desc: "Manage resource allocations" },
    ],
    user: [
      { name: "Profile Settings", desc: "Update your personal profile" },
      { name: "Privacy Settings", desc: "Configure privacy preferences" },
      { name: "Notification Settings", desc: "Manage your notifications" },
      { name: "Account Settings", desc: "Update account information" },
    ],
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4 text-blue-800">
        Settings - {userRole.toUpperCase()}
      </h2>

      <div className="space-y-4">
        {roleSettings[userRole].map((setting, index) => (
          <div
            key={index}
            className="p-4 bg-white rounded-lg shadow-sm border flex justify-between items-center"
          >
            <div>
              <h3 className="font-medium text-blue-800">{setting.name}</h3>
              <p className="text-sm text-gray-600 mt-1">{setting.desc}</p>
            </div>
            <button className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded text-sm">
              Configure
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
