import { useEffect, useState } from "react";
import api from "../services/api";

export default function Dashboard() {
  const [status, setStatus] = useState("checking");
  const [details, setDetails] = useState(null);

  useEffect(() => {
    api
      .get("/health")
      .then((res) => {
        setStatus("connected");
        setDetails(res.data);
      })
      .catch(() => {
        setStatus("error");
      });
  }, []);

  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-800 mb-4">Dashboard</h2>

      <div className="bg-white rounded-lg shadow p-5 max-w-md">
        <h3 className="text-sm font-medium text-slate-500 mb-2">
          Backend Connection
        </h3>

        {status === "checking" && (
          <p className="text-slate-500">Checking connection…</p>
        )}

        {status === "connected" && (
          <div>
            <p className="text-green-600 font-semibold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 inline-block" />
              Connected
            </p>
            <p className="text-sm text-slate-600 mt-2">
              {details?.app} — debug: {String(details?.debug)}
            </p>
          </div>
        )}

        {status === "error" && (
          <p className="text-red-600 font-semibold flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-red-500 inline-block" />
            Could not reach backend at http://127.0.0.1:8000
          </p>
        )}
      </div>
    </div>
  );
}
