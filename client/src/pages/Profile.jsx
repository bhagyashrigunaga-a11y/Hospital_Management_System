// import React from "react";
import React, { useState } from "react";
import { PanelCard, StatCard } from "../components/Cards";
import { useApiData } from "../hooks/useApiData";
import Loader from "../components/Loader";

export default function Profile() {
  const [editOpen, setEditOpen] = useState(false);
const [passwordOpen, setPasswordOpen] = useState(false);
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
  <div className="flex flex-col items-center gap-4 border-b border-slate-700 pb-6">

    <div className="flex h-24 w-24 items-center justify-center rounded-full bg-blue-600 text-4xl font-bold text-white">
      {user.name?.charAt(0).toUpperCase() || "A"}
    </div>

    <div className="text-center">
      <h2 className="text-2xl font-bold">
        {user.name || "N/A"}
      </h2>

      <p className="text-slate-400">
        {user.role || "Administrator"}
      </p>

      <span className="mt-2 inline-block rounded-full bg-green-600 px-3 py-1 text-sm text-white">
        ● Online
      </span>
    </div>

  </div>

  <div className="mt-6 grid gap-4 md:grid-cols-2">

    <div className="rounded-xl bg-slate-800 p-4">
      <p className="text-sm text-slate-400">Email</p>
      <p className="mt-2 font-semibold">
        {user.email || "N/A"}
      </p>
    </div>

    <div className="rounded-xl bg-slate-800 p-4">
      <p className="text-sm text-slate-400">Role</p>
      <p className="mt-2 font-semibold">
        {user.role || "Administrator"}
      </p>
    </div>

    <div className="rounded-xl bg-slate-800 p-4">
      <p className="text-sm text-slate-400">Department</p>
      <p className="mt-2 font-semibold">
        Hospital Management
      </p>
    </div>

    <div className="rounded-xl bg-slate-800 p-4">
      <p className="text-sm text-slate-400">Phone</p>
      <p className="mt-2 font-semibold">
        +91 9876543210
      </p>
    </div>

  </div>

  <div className="mt-6 flex gap-3">

    

   

  </div>

</PanelCard>
{editOpen && (
  <div className="fixed inset-0 flex items-center justify-center bg-black/50">

    <div className="w-[450px] rounded-xl bg-slate-900 p-6">

      <h2 className="mb-4 text-2xl font-bold">
        Edit Profile
      </h2>

      <input
        defaultValue={user.name}
        className="mb-3 w-full rounded-lg bg-slate-800 p-3"
      />

      <input
        defaultValue={user.email}
        className="mb-4 w-full rounded-lg bg-slate-800 p-3"
      />

      <div className="flex justify-end gap-3">

        <button
          onClick={() => setEditOpen(false)}
          className="rounded bg-gray-600 px-4 py-2"
        >
          Cancel
        </button>

        <button
          onClick={() => {
            alert("Profile Updated Successfully");
            setEditOpen(false);
          }}
          className="rounded bg-blue-600 px-4 py-2"
        >
          Save
        </button>

      </div>

    </div>

  </div>
)}
{passwordOpen && (
  <div className="fixed inset-0 flex items-center justify-center bg-black/50">

    <div className="w-[450px] rounded-xl bg-slate-900 p-6">

      <h2 className="mb-4 text-2xl font-bold">
        Change Password
      </h2>

      <input
        type="password"
        placeholder="Current Password"
        className="mb-3 w-full rounded-lg bg-slate-800 p-3"
      />

      <input
        type="password"
        placeholder="New Password"
        className="mb-3 w-full rounded-lg bg-slate-800 p-3"
      />

      <input
        type="password"
        placeholder="Confirm Password"
        className="mb-4 w-full rounded-lg bg-slate-800 p-3"
      />

      <div className="flex justify-end gap-3">

        <button
          onClick={() => setPasswordOpen(false)}
          className="rounded bg-gray-600 px-4 py-2"
        >
          Cancel
        </button>

        <button
          onClick={() => {
            alert("Password Changed Successfully");
            setPasswordOpen(false);
          }}
          className="rounded bg-blue-600 px-4 py-2"
        >
          Update
        </button>

      </div>

    </div>

  </div>
)}
    </div>
  );
}