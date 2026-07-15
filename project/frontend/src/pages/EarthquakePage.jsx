import { useEffect, useState } from "react";
import api from "../services/api";

const severityColors = {
  Minor: "bg-green-100 text-green-700 border-green-300",
  Light: "bg-yellow-100 text-yellow-700 border-yellow-300",
  Moderate: "bg-orange-100 text-orange-700 border-orange-300",
  Strong: "bg-red-100 text-red-700 border-red-300",
  Major: "bg-red-200 text-red-900 border-red-400",
  Unknown: "bg-slate-100 text-slate-500 border-slate-300",
};

export default function EarthquakePage() {
  const [earthquakes, setEarthquakes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [minMagnitude, setMinMagnitude] = useState(0);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get("/api/earthquake/recent", {
        params: { min_magnitude: minMagnitude, limit: 50 },
      });
      setEarthquakes(res.data.earthquakes);
    } catch (err) {
      setError("Failed to fetch earthquake data. Check backend is running.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const formatTime = (isoString) => {
    if (!isoString) return "—";
    const date = new Date(isoString);
    return date.toLocaleString();
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-800 mb-2">
        Earthquake Information Dashboard
      </h2>
      <p className="text-slate-500 mb-6">
        Live earthquake feed from USGS — past 24 hours, worldwide.
      </p>

      <div className="bg-white rounded-lg shadow p-4 mb-4 flex flex-wrap items-end gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-600 mb-1">
            Minimum Magnitude
          </label>
          <input
            type="number"
            min="0"
            step="0.1"
            value={minMagnitude}
            onChange={(e) => setMinMagnitude(e.target.value)}
            className="border border-slate-300 rounded-md px-3 py-2 text-sm w-32"
          />
        </div>
        <button
          onClick={fetchData}
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded-md transition-colors disabled:opacity-50"
        >
          {loading ? "Refreshing…" : "Refresh"}
        </button>
        <span className="text-sm text-slate-400 ml-auto">
          {earthquakes.length} results
        </span>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-md p-4 mb-4">
          {error}
        </div>
      )}

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-slate-600 text-left">
            <tr>
              <th className="px-4 py-3">Severity</th>
              <th className="px-4 py-3">Magnitude</th>
              <th className="px-4 py-3">Location</th>
              <th className="px-4 py-3">Depth (km)</th>
              <th className="px-4 py-3">Time (UTC)</th>
              <th className="px-4 py-3">Details</th>
            </tr>
          </thead>
          <tbody>
            {!loading && earthquakes.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-6 text-center text-slate-400">
                  No earthquakes found matching this filter.
                </td>
              </tr>
            )}

            {earthquakes.map((eq) => (
              <tr key={eq.id} className="border-t border-slate-100">
                <td className="px-4 py-3">
                  <span
                    className={`inline-block px-2 py-1 rounded-full text-xs font-medium border ${severityColors[eq.severity]}`}
                  >
                    {eq.severity}
                  </span>
                </td>
                <td className="px-4 py-3 font-semibold text-slate-800">
                  {eq.magnitude !== null ? eq.magnitude.toFixed(1) : "—"}
                </td>
                <td className="px-4 py-3 text-slate-700">{eq.place}</td>
                <td className="px-4 py-3 text-slate-600">
                  {eq.depth_km !== null ? eq.depth_km.toFixed(1) : "—"}
                </td>
                <td className="px-4 py-3 text-slate-500">
                  {formatTime(eq.time)}
                </td>
                <td className="px-4 py-3">
                  <a
                    href={eq.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline"
                  >
                    USGS Link
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
