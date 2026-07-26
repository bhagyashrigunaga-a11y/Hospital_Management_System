import { useState, useEffect } from "react";
import api from "../services/api";
import { PrimaryButton, SecondaryButton } from "./Buttons";
import { toast } from "react-toastify";

const initialForm = {
  medicineName: "",
  manufacturer: "",
  category: "",
  batchNumber: "",
  expiryDate: "",
  stockQuantity: "",
  unitPrice: "",
  supplier: "",
  description: "",
};

export default function AddPharmacyModal({
  isOpen,
  medicine,
  onClose,
  onSuccess,
}) {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
  if (medicine) {
    setForm({
      medicineName: medicine.medicineName || "",
      manufacturer: medicine.manufacturer || "",
      category: medicine.category || "",
      batchNumber: medicine.batchNumber || "",
      expiryDate: medicine.expiryDate
        ? medicine.expiryDate.split("T")[0]
        : "",
      stockQuantity: medicine.stockQuantity || "",
      unitPrice: medicine.unitPrice || "",
      supplier: medicine.supplier || "",
      description: medicine.description || "",
    });
  } else {
    setForm(initialForm);
  }
}, [medicine]);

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

if (medicine) {
  await api.put(`/pharmacy/${medicine._id}`, form);
  toast.success("Medicine updated successfully");
} else {
  await api.post("/pharmacy", form);
  toast.success("Medicine added successfully");
}

      setForm(initialForm);

      onSuccess();

      onClose();
    } catch (err) {
      toast.error(
  err.response?.data?.message ||
  "Unable to add medicine"
);
    } finally {
      setLoading(false);
    }
  }

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-slate-900 rounded-xl p-6 w-full max-w-xl text-white">
        <h2 className="text-2xl font-bold mb-5">
  {medicine ? "Edit Medicine" : "Add Medicine"}
</h2>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-2 gap-4"
        >
          <input
            name="medicineName"
            placeholder="Medicine Name"
            value={form.medicineName}
            onChange={handleChange}
            className="rounded border p-2 bg-slate-800"
            required
          />

          <input
            name="manufacturer"
            placeholder="Manufacturer"
            value={form.manufacturer}
            onChange={handleChange}
            className="rounded border p-2 bg-slate-800"
            required
          />

          <input
            name="category"
            placeholder="Category"
            value={form.category}
            onChange={handleChange}
            className="rounded border p-2 bg-slate-800"
            required
          />

          <input
            name="batchNumber"
            placeholder="Batch Number"
            value={form.batchNumber}
            onChange={handleChange}
            className="rounded border p-2 bg-slate-800"
            required
          />

          <input
            type="date"
            name="expiryDate"
            value={form.expiryDate}
            onChange={handleChange}
            className="rounded border p-2 bg-slate-800"
            required
          />

          <input
            type="number"
            name="stockQuantity"
            placeholder="Stock Quantity"
            value={form.stockQuantity}
            onChange={handleChange}
            className="rounded border p-2 bg-slate-800"
            required
          />

          <input
            type="number"
            name="unitPrice"
            placeholder="Unit Price"
            value={form.unitPrice}
            onChange={handleChange}
            className="rounded border p-2 bg-slate-800"
            required
          />

          <input
            name="supplier"
            placeholder="Supplier"
            value={form.supplier}
            onChange={handleChange}
            className="rounded border p-2 bg-slate-800"
            required
          />

          <textarea
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
            className="col-span-2 rounded border p-2 bg-slate-800"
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
  : medicine
  ? "Update"
  : "Create"}
            </PrimaryButton>
          </div>
        </form>
      </div>
    </div>
  );
}