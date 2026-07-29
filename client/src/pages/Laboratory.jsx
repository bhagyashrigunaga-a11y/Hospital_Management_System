import React, { useState } from "react";
import api from "../services/api";
import { PanelCard } from "../components/Cards";
import { DataTable } from "../components/Tables";
import { useApiData } from "../hooks/useApiData";
import Loader from "../components/Loader";
import AddLaboratoryModal from "../components/AddLaboratoryModal";
import { toast } from "react-toastify";

export default function Laboratory() {
  
  const [isOpen, setIsOpen] = useState(false);
  const [selectedTest, setSelectedTest] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [viewTest, setViewTest] = useState(null);

async function handleDelete(id) {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this laboratory test?"
  );

  if (!confirmDelete) return;

  try {
    await api.delete(`/laboratory/${id}`);

    toast.success("Laboratory Test deleted successfully");

    setRefreshKey((prev) => prev + 1);
  } catch (err) {
    toast.error(
  err.response?.data?.message ||
  "Unable to delete laboratory test"
);

  }
}
  const { data, loading, error } = useApiData("/laboratory", {
    refreshKey,
  });

  console.log("Laboratory Records:", data);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">

  <div className="rounded-xl bg-slate-800 p-4">
    <p className="text-slate-400">Total Tests</p>
    <h2 className="text-3xl font-bold">
      {data?.length || 0}
    </h2>
  </div>

  <div className="rounded-xl bg-slate-800 p-4">
    <p className="text-slate-400">Completed</p>
    <h2 className="text-3xl font-bold text-green-500">
      {data?.filter(
        (test) => test.testStatus === "Completed"
      ).length || 0}
    </h2>
  </div>

  <div className="rounded-xl bg-slate-800 p-4">
    <p className="text-slate-400">Pending</p>
    <h2 className="text-3xl font-bold text-yellow-500">
      {data?.filter(
        (test) => test.testStatus === "Pending"
      ).length || 0}
    </h2>
  </div>

  <div className="rounded-xl bg-slate-800 p-4">
    <p className="text-slate-400">Today's Tests</p>
    <h2 className="text-3xl font-bold text-blue-500">
      {data?.filter(
        (test) =>
          new Date(test.createdAt).toLocaleDateString() ===
          new Date().toLocaleDateString()
      ).length || 0}
    </h2>
  </div>

</div>
      <PanelCard
        title="Lab Queue"
        action={
          <button
            className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
            onClick={() => {
              setSelectedTest(null);
              setIsOpen(true);
            }}
          >
            + Add Laboratory Test
          </button>
        }
      >
  <div className="mb-4">
    <input
      type="text"
      placeholder="Search by Patient, Test Name or Test ID..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="w-full rounded-lg border border-slate-600 bg-slate-800 p-3 text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  </div>
<div className="mb-4">
  <select
    value={statusFilter}
    onChange={(e) => setStatusFilter(e.target.value)}
    className="rounded-lg border border-slate-600 bg-slate-800 px-3 py-2 text-white"
  >
    <option value="All">All Status</option>
    <option value="Pending">Pending</option>
    <option value="Completed">Completed</option>
  </select>
</div>
  {loading ? (
          <Loader />
        ) : error ? (
          <p className="text-red-500">{error}</p>
        ) : (
          <DataTable
            headers={["Test ID", "Patient", "Test", "Status", "Result","Action"]}
rows={(data || [])
.filter((test) => {
  const value = search.toLowerCase();

  const matchesSearch =
    test.testId?.toLowerCase().includes(value) ||
    test.testName?.toLowerCase().includes(value) ||
    test.patient?.fullName?.toLowerCase().includes(value);

  const matchesStatus =
    statusFilter === "All" ||
    test.testStatus === statusFilter;

  return matchesSearch && matchesStatus;
})
  .map((test) => [
      test.testId || "—",
  test.patient?.fullName || "—",
  test.testName || "—",
<span
  className={`rounded-full px-3 py-1 text-xs font-semibold ${
    test.testStatus === "Completed"
      ? "bg-green-100 text-green-700"
      : "bg-yellow-100 text-yellow-700"
  }`}
>
  {test.testStatus}
</span>,
<span
  className={`rounded-full px-3 py-1 text-xs font-semibold ${
    test.result
      ? "bg-green-100 text-green-700"
      : "bg-yellow-100 text-yellow-700"
  }`}
>
  {test.result || "Pending"}
</span>,

<div className="flex gap-2">
  <button
  className="rounded bg-green-600 px-3 py-1 text-white hover:bg-green-700"
  onClick={() => setViewTest(test)}
>
  View
</button>
  <button
    className="rounded bg-blue-600 px-3 py-1 text-white hover:bg-blue-700"
    onClick={() => {
      setSelectedTest(test);
      setIsOpen(true);
    }}
  >
    Edit
  </button>

  <button
    className="rounded bg-red-600 px-3 py-1 text-white hover:bg-red-700"
    onClick={() => handleDelete(test._id)}
  >
    Delete
  </button>
</div>,
])}
          />
        )}
      </PanelCard>

      <AddLaboratoryModal
        isOpen={isOpen}
        laboratoryTest={selectedTest}
        onClose={() => {
          setIsOpen(false);
          setSelectedTest(null);
        }}
        onSuccess={() => {
          setRefreshKey((prev) => prev + 1);
        }}
      />
      {viewTest && (
  <div className="fixed inset-0 flex items-center justify-center bg-black/50">

    <div className="w-[500px] rounded-xl bg-slate-900 p-6">

      <h2 className="mb-4 text-2xl font-bold">
        Laboratory Test Details
      </h2>

      <p><b>Test ID:</b> {viewTest.testId}</p>

      <p><b>Patient:</b> {viewTest.patient?.fullName}</p>

      <p><b>Test Name:</b> {viewTest.testName}</p>

      <p><b>Status:</b> {viewTest.testStatus}</p>

      <p><b>Result:</b> {viewTest.result}</p>

      <button
        onClick={() => setViewTest(null)}
        className="mt-5 rounded bg-blue-600 px-4 py-2 text-white"
      >
        Close
      </button>

    </div>

  </div>
)}
    </div>
  );
}