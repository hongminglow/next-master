export default function AnalyticsLoading() {
  return (
    <div className="space-y-4">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="p-4 bg-gray-400 rounded-lg animate-pulse">
          <div className="h-4 bg-gray-300 rounded mb-2"></div>
          <div className="h-6 bg-gray-300 rounded mb-1"></div>
          <div className="h-3 bg-gray-300 rounded w-12"></div>
        </div>
      ))}
    </div>
  );
}
