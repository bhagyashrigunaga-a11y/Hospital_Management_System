import { useState } from "react";
import { PrimaryButton, SecondaryButton } from "./Buttons";
import { toast } from "react-toastify";

export default function CreatePrescriptionModal({
  isOpen,
  onClose,
}) {
  const [form, setForm] = useState({
    patient: "",
    medicine: "",
    dosage: "",
    duration: "",
    notes: "",
  });

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    toast.success("Prescription created successfully");

    setForm({
      patient: "",
      medicine: "",
      dosage: "",
      duration: "",
      notes: "",
    });

    onClose();
  }

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="w-full max-w-lg rounded-xl bg-slate-900 p-6 text-white">
        <h2 className="mb-5 text-2xl font-bold">
          Create Prescription
        </h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          <input
            name="patient"
            placeholder="Patient Name"
            value={form.patient}
            onChange={handleChange}
            className="w-full rounded border bg-slate-800 p-2"
            required
          />

          <input
            name="medicine"
            placeholder="Medicine"
            value={form.medicine}
            onChange={handleChange}
            className="w-full rounded border bg-slate-800 p-2"
            required
          />

          <input
            name="dosage"
            placeholder="Dosage"
            value={form.dosage}
            onChange={handleChange}
            className="w-full rounded border bg-slate-800 p-2"
            required
          />

          <input
            name="duration"
            placeholder="Duration"
            value={form.duration}
            onChange={handleChange}
            className="w-full rounded border bg-slate-800 p-2"
            required
          />

          <textarea
            name="notes"
            placeholder="Notes"
            value={form.notes}
            onChange={handleChange}
            className="w-full rounded border bg-slate-800 p-2"
          />

          <div className="flex justify-end gap-3">
            <SecondaryButton
              type="button"
              onClick={onClose}
            >
              Cancel
            </SecondaryButton>

            <PrimaryButton type="submit">
              Save
            </PrimaryButton>
          </div>
        </form>
      </div>
    </div>
  );
}