import React from "react";
import { PanelCard, StatCard } from "../components/Cards";
import { useApiData } from "../hooks/useApiData";
import Loader from "../components/Loader";

export default function Profile() {
  const { data, loading, error } = useApiData("/auth/profile");

  if (loading) return <Loader />;

  if (error) {
    return <p className="text-red-500">{error}</p>;
  }

  const user = data?.user || {};

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard
          title="Role"
          value={user.role || "N/A"}
          detail="Hospital Operations"
          tone="blue"
        />

        <StatCard
          title="Shift"
          value="Full Day"
          detail="Coverage Active"
          tone="green"
        />

        <StatCard
          title="Last Login"
          value="Today"
          detail="Current Session"
          tone="amber"
        />
      </div>

      <PanelCard title="Account Details">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Name
            </p>
            <p className="mt-2 font-semibold">
              {user.name || "N/A"}
            </p>
          </div>

          <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Email
            </p>
            <p className="mt-2 font-semibold">
              {user.email || "N/A"}
            </p>
          </div>
        </div>
      </PanelCard>
    </div>
  );
}