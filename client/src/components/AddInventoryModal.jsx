import { useState, useEffect } from "react";
import api from "../services/api";
import { PrimaryButton, SecondaryButton } from "./Buttons";
import { toast } from "react-toastify";

const initialForm = {
  itemName: "",
  category: "",
  quantity: "",
  location: "",
  supplier: "",
  purchaseDate: "",
  description: "",
};

export default function AddInventoryModal({
  isOpen,
  inventory,
  onClose,
  onSuccess,
}) {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (inventory) {
      setForm({
        itemName: inventory.itemName || "",
        category: inventory.category || "",
        quantity: inventory.quantity || "",
        location: inventory.location || "",
        supplier: inventory.supplier || "",
        purchaseDate: inventory.purchaseDate
          ? inventory.purchaseDate.split("T")[0]
          : "",
        description: inventory.description || "",
      });
    } else {
      setForm(initialForm);
    }
  }, [inventory]);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      setLoading(true);

      if (inventory) {
        await api.put(`/inventory/${inventory._id}`, form);
        toast.success("Inventory updated successfully");
      } else {
        await api.post("/inventory", form);
        toast.success("Inventory created successfully");
      }

      setForm(initialForm);

      if (onSuccess) {
        onSuccess();
      }

      onClose();
    } catch (err) {
     toast.error(
  err.response?.data?.message ||
  "Unable to save inventory"
);
    } finally {
      setLoading(false);
    }
  }

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-full max-w-2xl rounded-xl bg-slate-900 p-6 text-white">
        <h2 className="mb-6 text-2xl font-bold">
          {inventory ? "Edit Inventory" : "Add Inventory"}
        </h2>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-2 gap-4"
        >
          <input
            name="itemName"
            placeholder="Item Name"
            value={form.itemName}
            onChange={handleChange}
            className="rounded border bg-slate-800 p-2"
            required
          />

          <input
            name="category"
            placeholder="Category"
            value={form.category}
            onChange={handleChange}
            className="rounded border bg-slate-800 p-2"
            required
          />

          <input
            type="number"
            name="quantity"
            placeholder="Quantity"
            value={form.quantity}
            onChange={handleChange}
            className="rounded border bg-slate-800 p-2"
            required
          />

          <input
            name="location"
            placeholder="Location"
            value={form.location}
            onChange={handleChange}
            className="rounded border bg-slate-800 p-2"
            required
          />

          <input
            name="supplier"
            placeholder="Supplier"
            value={form.supplier}
            onChange={handleChange}
            className="rounded border bg-slate-800 p-2"
            required
          />

          <input
            type="date"
            name="purchaseDate"
            value={form.purchaseDate}
            onChange={handleChange}
            className="rounded border bg-slate-800 p-2"
            required
          />

          <textarea
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
            className="col-span-2 rounded border bg-slate-800 p-2"
          />

          <div className="col-span-2 flex justify-end gap-3">
            <SecondaryButton
              type="button"
              onClick={onClose}
            >
              Cancel
            </SecondaryButton>

            <PrimaryButton
              type="submit"
              disabled={loading}
            >
              {loading
                ? "Saving..."
                : inventory
                ? "Update"
                : "Create"}
            </PrimaryButton>
          </div>
        </form>
      </div>
    </div>
  );
}