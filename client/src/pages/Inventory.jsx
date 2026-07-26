import React, { useState } from "react";
import { PanelCard } from "../components/Cards";
import { DataTable } from "../components/Tables";
import { useApiData } from "../hooks/useApiData";
import Loader from "../components/Loader";
import api from "../services/api";
import AddInventoryModal from "../components/AddInventoryModal";

export default function Inventory() {
  const [refreshKey, setRefreshKey] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const { data, loading, error } = useApiData("/inventory", {
    refreshKey,
  });

  async function handleDelete(id) {
    if (!window.confirm("Delete this inventory item?")) return;

    try {
      await api.delete(`/inventory/${id}`);
      alert("Inventory deleted successfully");
      setRefreshKey((prev) => prev + 1);
    } catch (err) {
      alert(err.response?.data?.message || "Delete failed");
    }
  }

  return (
    <div className="space-y-6">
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
            rows={(data || []).map((item) => [
              item.itemId,
              item.itemName,
              item.category,
              item.quantity,
              item.location,
              item.status,
              <div className="flex gap-2" key={item._id}>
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
    </div>
  );
}