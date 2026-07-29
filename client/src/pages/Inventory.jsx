import React, { useState } from "react";
import { PanelCard } from "../components/Cards";
import { DataTable } from "../components/Tables";
import { useApiData } from "../hooks/useApiData";
import Loader from "../components/Loader";
import api from "../services/api";
import AddInventoryModal from "../components/AddInventoryModal";
import { toast } from "react-toastify";

export default function Inventory() {
  const [refreshKey, setRefreshKey] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [viewItem, setViewItem] = useState(null);

  const { data, loading, error } = useApiData("/inventory", {
    refreshKey,
  });

  async function handleDelete(id) {
    if (!window.confirm("Delete this inventory item?")) return;

    try {
      await api.delete(`/inventory/${id}`);
      toast.success("Inventory deleted successfully");
      setRefreshKey((prev) => prev + 1);
    } catch (err) {
      toast.error(err.response?.data?.message || "Delete failed");
    }
  }

const filteredItems = (data || []).filter((item) => {
  const keyword = search.toLowerCase();

  const matchesSearch =
    item.itemName?.toLowerCase().includes(keyword) ||
    item.itemId?.toLowerCase().includes(keyword) ||
    item.category?.toLowerCase().includes(keyword);

  const currentStatus =
    item.quantity === 0
      ? "Out of Stock"
      : item.quantity <= 20
      ? "Low Stock"
      : "Available";

  const matchesStatus =
    statusFilter === "All" ||
    currentStatus === statusFilter;

  return matchesSearch && matchesStatus;
});


  const totalItems = filteredItems.length;

const availableItems = filteredItems.filter(
  (item) => item.quantity > 20
).length;

const lowStockItems = filteredItems.filter(
  (item) => item.quantity > 0 && item.quantity <= 20
).length;

const outOfStockItems = filteredItems.filter(
  (item) => item.quantity === 0
).length;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">

  <div className="rounded-xl bg-slate-900 p-5 text-white">
    <p>Total Items</p>
    <h2 className="mt-2 text-3xl font-bold">{totalItems}</h2>
  </div>

  <div className="rounded-xl bg-green-700 p-5 text-white">
    <p>Available</p>
    <h2 className="mt-2 text-3xl font-bold">{availableItems}</h2>
  </div>

  <div className="rounded-xl bg-yellow-600 p-5 text-white">
    <p>Low Stock</p>
    <h2 className="mt-2 text-3xl font-bold">{lowStockItems}</h2>
  </div>

  <div className="rounded-xl bg-red-700 p-5 text-white">
    <p>Out of Stock</p>
    <h2 className="mt-2 text-3xl font-bold">{outOfStockItems}</h2>
  </div>

</div>
      <PanelCard
        title="Inventory Overview"
        action={
          <button
            className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
            onClick={() => {
              setSelectedItem(null);
              setIsOpen(true);
            }}
          >
            + Add Inventory
          </button>
        }
      >
        <div className="mb-4">
  <input
    type="text"
    placeholder="Search Item..."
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
              "Item ID",
              "Item Name",
              "Category",
              "Quantity",
              "Location",
              "Status",
              "Action",
            ]}
            rows={filteredItems.map((item) => [
              item.itemId,
              item.itemName,
              item.category,
              item.quantity,
              item.location,
<div
  className={`rounded-full px-3 py-1 text-center text-sm font-semibold ${
    item.quantity === 0
      ? "bg-red-100 text-red-700"
      : item.quantity <= 20
      ? "bg-yellow-100 text-yellow-700"
      : "bg-green-100 text-green-700"
  }`}
>
  {item.quantity === 0
    ? "Out of Stock"
    : item.quantity <= 20
    ? "Low Stock"
    : "Available"}
</div>,
              <div className="flex gap-2" key={item._id}>
                <button
  className="rounded bg-green-600 px-2 py-1 text-white"
  onClick={() => setViewItem(item)}
>
  View
</button>
                <button
                  className="rounded bg-blue-600 px-2 py-1 text-white"
                  onClick={() => {
                    setSelectedItem(item);
                    setIsOpen(true);
                  }}
                >
                  Edit
                </button>

                <button
                  className="rounded bg-red-600 px-2 py-1 text-white"
                  onClick={() => handleDelete(item._id)}
                >
                  Delete
                </button>
              </div>,
            ])}
          />
        )}
      </PanelCard>

      <AddInventoryModal
        isOpen={isOpen}
        inventory={selectedItem}
        onClose={() => {
          setIsOpen(false);
          setSelectedItem(null);
        }}
        onSuccess={() => {
          setRefreshKey((prev) => prev + 1);
        }}
      />
      {viewItem && (
  <div className="fixed inset-0 flex items-center justify-center bg-black/50">

    <div className="w-[500px] rounded-xl bg-slate-900 p-6">

      <h2 className="mb-4 text-2xl font-bold">
        Inventory Details
      </h2>

      <p><b>ID:</b> {viewItem.itemId}</p>

      <p><b>Name:</b> {viewItem.itemName}</p>

      <p><b>Category:</b> {viewItem.category}</p>

      <p><b>Quantity:</b> {viewItem.quantity}</p>

      <p><b>Location:</b> {viewItem.location}</p>

      <p>
        <b>Status:</b>{" "}
        {viewItem.quantity === 0
          ? "Out of Stock"
          : viewItem.quantity <= 20
          ? "Low Stock"
          : "Available"}
      </p>

      <button
        onClick={() => setViewItem(null)}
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