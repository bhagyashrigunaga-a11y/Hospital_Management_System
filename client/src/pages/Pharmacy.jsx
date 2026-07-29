import React, { useState } from "react";
import { PanelCard } from "../components/Cards";
import { DataTable } from "../components/Tables";
import { useApiData } from "../hooks/useApiData";
import Loader from "../components/Loader";
import api from "../services/api";
import AddPharmacyModal from "../components/AddPharmacyModal";
import { toast } from "react-toastify";

export default function Pharmacy() {
  
const [refreshKey, setRefreshKey] = useState(0);
const [search, setSearch] = useState("");
const [isOpen, setIsOpen] = useState(false);
const [selectedMedicine, setSelectedMedicine] = useState(null);
const [statusFilter, setStatusFilter] = useState("All");
const [viewMedicine, setViewMedicine] = useState(null);
  const { data, loading, error } = useApiData("/pharmacy", {
    refreshKey,
  });

  async function handleDelete(id) {
    if (!window.confirm("Delete this medicine?")) return;

    try {
      await api.delete(`/pharmacy/${id}`);
toast.success("Medicine deleted successfully");
      setRefreshKey((prev) => prev + 1);
    } catch (err) {
toast.error(err.response?.data?.message || "Delete failed");
    }
  }
const filteredMedicines = (data || []).filter((medicine) => {
  const keyword = search.toLowerCase();

  const matchesSearch =
    medicine.medicineName?.toLowerCase().includes(keyword) ||
    medicine.medicineId?.toLowerCase().includes(keyword) ||
    medicine.category?.toLowerCase().includes(keyword);

  const currentStatus =
    medicine.stockQuantity === 0
      ? "Out of Stock"
      : medicine.stockQuantity <= 100
      ? "Low Stock"
      : "Available";

  const matchesStatus =
    statusFilter === "All" ||
    currentStatus === statusFilter;

  return matchesSearch && matchesStatus;
});
const totalMedicines = filteredMedicines.length;

const availableMedicines = filteredMedicines.filter(
  (medicine) => medicine.stockQuantity > 100
).length;

const lowStockMedicines = filteredMedicines.filter(
  (medicine) =>
    medicine.stockQuantity > 0 &&
    medicine.stockQuantity <= 100
).length;

const outOfStockMedicines = filteredMedicines.filter(
  (medicine) => medicine.stockQuantity === 0
).length;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">

  <div className="rounded-xl bg-slate-900 p-5 text-white shadow">
    <p className="text-sm text-slate-400">Total Medicines</p>
    <h2 className="mt-2 text-3xl font-bold">
      {totalMedicines}
    </h2>
  </div>

  <div className="rounded-xl bg-green-700 p-5 text-white shadow">
    <p className="text-sm">Available</p>
    <h2 className="mt-2 text-3xl font-bold">
      {availableMedicines}
    </h2>
  </div>

  <div className="rounded-xl bg-yellow-600 p-5 text-white shadow">
    <p className="text-sm">Low Stock</p>
    <h2 className="mt-2 text-3xl font-bold">
      {lowStockMedicines}
    </h2>
  </div>

  <div className="rounded-xl bg-red-700 p-5 text-white shadow">
    <p className="text-sm">Out of Stock</p>
    <h2 className="mt-2 text-3xl font-bold">
      {outOfStockMedicines}
    </h2>
  </div>

</div>
      <PanelCard
        title="Medication Inventory"
        action={
         <button
  className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
onClick={() => {
  setSelectedMedicine(null);
  setIsOpen(true);
}}
>

  + Add Medicine
</button>
        }
      >
          <div className="mb-4">
  <input
    type="text"
    placeholder="Search Medicine..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    className="w-full rounded-lg border border-slate-600 bg-slate-800 px-4 py-2 text-white placeholder:text-slate-400"
  />
</div>

<div className="mb-4">
  <select
    value={statusFilter}
    onChange={(e) => setStatusFilter(e.target.value)}
    className="rounded-lg border border-slate-600 bg-slate-800 px-3 py-2 text-white"
  >
    <option value="All">All Status</option>
    <option value="Available">Available</option>
    <option value="Low Stock">Low Stock</option>
    <option value="Out of Stock">Out of Stock</option>
  </select>
</div>
        {loading ? (
          <Loader />
        ) : error ? (
          <p className="text-red-500">{error}</p>
        ) : (
          <DataTable
            headers={[
              "Medicine ID",
              "Medicine",
              "Category",
              "Stock",
              "Price",
              "Status",
              "Action",
            ]}
rows={filteredMedicines.map((medicine) => [              medicine.medicineId,
              medicine.medicineName,
              medicine.category,
              medicine.stockQuantity,
              `₹${medicine.unitPrice}`,
              <div
  className={`rounded-full px-3 py-1 text-center text-sm font-semibold ${
    medicine.stockQuantity === 0
      ? "bg-red-100 text-red-700"
      : medicine.stockQuantity <= 100
      ? "bg-yellow-100 text-yellow-700"
      : "bg-green-100 text-green-700"
  }`}
>
  {medicine.stockQuantity === 0
    ? "Out of Stock"
    : medicine.stockQuantity <= 100
    ? "Low Stock"
    : "Available"}
</div>,
              <div className="flex gap-2">
                <button
  className="rounded bg-green-600 px-2 py-1 text-white"
  onClick={() => setViewMedicine(medicine)}
>
  View
</button>
  <button
    className="rounded bg-blue-600 px-2 py-1 text-white"
    onClick={() => {
      setSelectedMedicine(medicine);
      setIsOpen(true);
    }}
  >
    Edit
  </button>

  <button
    className="rounded bg-red-600 px-2 py-1 text-white"
    onClick={() => handleDelete(medicine._id)}
  >
    Delete
  </button>
</div>,
            ])}
          />
        )}
      </PanelCard>
      <AddPharmacyModal
  isOpen={isOpen}
  medicine={selectedMedicine}
  onClose={() => {
    setIsOpen(false);
    setSelectedMedicine(null);
  }}
  onSuccess={() => {
    setRefreshKey((prev) => prev + 1);
  }}
/>

{viewMedicine && (
  <div className="fixed inset-0 flex items-center justify-center bg-black/50">

    <div className="w-[500px] rounded-xl bg-slate-900 p-6">

      <h2 className="mb-4 text-2xl font-bold">
        Medicine Details
      </h2>

      <p><b>ID:</b> {viewMedicine.medicineId}</p>

      <p><b>Name:</b> {viewMedicine.medicineName}</p>

      <p><b>Category:</b> {viewMedicine.category}</p>

      <p><b>Stock:</b> {viewMedicine.stockQuantity}</p>

      <p><b>Price:</b> ₹{viewMedicine.unitPrice}</p>

      <p>
        <b>Status:</b>{" "}
        {viewMedicine.stockQuantity === 0
          ? "Out of Stock"
          : viewMedicine.stockQuantity <= 100
          ? "Low Stock"
          : "Available"}
      </p>

      <button
        onClick={() => setViewMedicine(null)}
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