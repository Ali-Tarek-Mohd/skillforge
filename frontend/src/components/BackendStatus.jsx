import { useEffect, useState } from "react";
import api from "../services/api";

function BackendStatus() {
  const [status, setStatus] = useState("Checking backend...");
  const [appName, setAppName] = useState("");

  useEffect(() => {
    async function checkBackend() {
      try {
        const response = await api.get("/health");
        setStatus(response.data.status);
        setAppName(response.data.app);
      } catch (error) {
        setStatus("offline");
        setAppName("Backend not connected");
      }
    }

    checkBackend();
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-6 pb-10">
      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
        <p className="text-sm text-slate-400">Backend Status</p>
        <p className="mt-1 font-semibold text-white">
          {appName} — {status}
        </p>
      </div>
    </div>
  );
}

export default BackendStatus;