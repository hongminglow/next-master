export default function AnalyticsSlot() {
  const analyticsData = [
    { metric: "Total Users", value: "1,234", change: "+12%" },
    { metric: "Revenue", value: "$45,678", change: "+8%" },
    { metric: "Orders", value: "567", change: "+15%" },
    { metric: "Conversion", value: "3.4%", change: "-2%" },
  ];

  return (
    <div className="space-y-4">
      {analyticsData.map((item, index) => (
        <div key={index} className="p-4 bg-gray-50 rounded-lg">
          <div className="text-sm text-gray-600">{item.metric}</div>
          <div className="text-xl font-bold text-blue-800">{item.value}</div>
          <div
            className={`text-sm ${
              item.change.startsWith("+") ? "text-green-600" : "text-red-600"
            }`}
          >
            {item.change}
          </div>
        </div>
      ))}

      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <h3 className="font-medium text-blue-800">Quick Stats</h3>
        <p className="text-sm text-blue-600 mt-1">
          This analytics panel is always visible regardless of user role.
        </p>
      </div>
    </div>
  );
}
