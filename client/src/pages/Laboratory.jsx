import React, { useState } from "react";
import api from "../services/api";
import { PanelCard } from "../components/Cards";
import { DataTable } from "../components/Tables";
import { useApiData } from "../hooks/useApiData";
import Loader from "../components/Loader";
import AddLaboratoryModal from "../components/AddLaboratoryModal";

export default function Laboratory() {
  
  const [isOpen, setIsOpen] = useState(false);
  const [selectedTest, setSelectedTest] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);
  const [search, setSearch] = useState("");
async function handleDelete(id) {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this laboratory test?"
  );

  if (!confirmDelete) return;

  try {
    await api.delete(`/laboratory/${id}`);

    alert("Laboratory Test deleted successfully");

    setRefreshKey((prev) => prev + 1);
  } catch (err) {
    alert(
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

    return (
      test.testId?.toLowerCase().includes(value) ||
      test.testName?.toLowerCase().includes(value) ||
      test.patient?.fullName?.toLowerCase().includes(value)
    );
  })
  .map((test) => [
      test.testId || "—",
  test.patient?.fullName || "—",
  test.testName || "—",
  test.testStatus || "Pending",
  test.result || "Pending",

<div className="flex gap-2">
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
    </div>
  );
}