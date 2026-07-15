import { useState } from "react";
import api from "../services/api";

const riskColors = {
  Low: "bg-green-100 text-green-700 border-green-300",
  Medium: "bg-yellow-100 text-yellow-700 border-yellow-300",
  High: "bg-orange-100 text-orange-700 border-orange-300",
  Severe: "bg-red-100 text-red-700 border-red-300",
};

export default function FloodPage() {
  const [form, setForm] = useState({
    location: "",
    rainfall_mm: "",
    river_level_m: "",
    soil_saturation_pct: "",
  });
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setResult(null);
    setLoading(true);

    try {
      const res = await api.post("/api/flood/predict", {
        location: form.location || null,
        rainfall_mm: parseFloat(form.rainfall_mm),
        river_level_m: parseFloat(form.river_level_m),
        soil_saturation_pct: parseFloat(form.soil_saturation_pct),
      });
      setResult(res.data);
    } catch (err) {
      setError("Failed to get prediction. Check backend is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-800 mb-2">Flood Prediction</h2>
      <p className="text-slate-500 mb-6">
        Rule-based flood risk scoring using rainfall, river level, and soil saturation.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-lg shadow p-5 space-y-4"
        >
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">
              Location (optional)
            </label>
            <input
              type="text"
              name="location"
              value={form.location}
              onChange={handleChange}
              placeholder="e.g. Kolkata"
              className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">
              Rainfall (mm / 24hr)
            </label>
            <input
              type="number"
              name="rainfall_mm"
              value={form.rainfall_mm}
              onChange={handleChange}
              required
              min="0"
              step="0.1"
              className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">
              River Level (m above normal)
            </label>
            <input
              type="number"
              name="river_level_m"
              value={form.river_level_m}
              onChange={handleChange}
              required
              min="0"
              step="0.1"
              className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">
              Soil Saturation (%)
            </label>
            <input
              type="number"
              name="soil_saturation_pct"
              value={form.soil_saturation_pct}
              onChange={handleChange}
              required
              min="0"
              max="100"
              step="0.1"
              className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-md transition-colors disabled:opacity-50"
          >
            {loading ? "Calculating…" : "Predict Flood Risk"}
          </button>

          {error && <p className="text-red-600 text-sm">{error}</p>}
        </form>

        <div className="bg-white rounded-lg shadow p-5">
          <h3 className="text-sm font-medium text-slate-500 mb-3">Prediction Result</h3>

          {!result && (
            <p className="text-slate-400 text-sm">
              Fill the form and submit to see the risk assessment.
            </p>
          )}

          {result && (
            <div className="space-y-4">
              <div
                className={`border rounded-md px-4 py-3 font-semibold text-lg ${riskColors[result.risk_level]}`}
              >
                {result.risk_level} Risk
                <span className="block text-sm font-normal mt-1">
                  Score: {result.score} / {result.max_score}
                </span>
              </div>

              <div>
                <h4 className="text-xs font-medium text-slate-500 uppercase mb-2">
                  Reasoning
                </h4>
                <ul className="space-y-1 text-sm text-slate-600 list-disc list-inside">
                  {result.reasoning.map((r, i) => (
                    <li key={i}>{r}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
