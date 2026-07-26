import React, { useState } from "react";
import { PanelCard } from '../components/Cards';
import { DataTable } from '../components/Tables';
import { PrimaryButton } from '../components/Buttons';
import { useApiData } from '../hooks/useApiData';
import Loader from '../components/Loader';
import AddAppointmentModal from "../components/AddAppointmentModal";
import api from "../services/api";

export default function Appointments() {
  const [refresh, setRefresh] = useState(false);
const [isOpen, setIsOpen] = useState(false);
const [selectedAppointment, setSelectedAppointment] = useState(null);
const [search, setSearch] = useState("");

  const { data, loading, error } = useApiData("/appointments", {
  refreshKey: refresh,
});


  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">Scheduling</p>
          <h2 className="text-2xl font-semibold">Appointments</h2>
        </div>
        <PrimaryButton onClick={() => setIsOpen(true)}>
  Schedule
</PrimaryButton>
      </div>
      <PanelCard title="Today’s Schedule">
        <div className="mb-4">
  <input
    type="text"
    placeholder="Search by Patient, Doctor or Appointment ID..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    className="w-full rounded-lg border border-slate-600 bg-slate-800 p-3 text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
  />
</div>
        {loading ? <Loader /> : error ? <p className="text-sm text-rose-600">{error}</p> : 
<DataTable
headers={[
  "Appointment ID",
  "Patient",
  "Doctor",
  "Department",
  "Date",
  "Time",
  "Type",
  "Status",
  "Actions",
]}
rows={(data || [])
  .filter((appointment) => {
    const value = search.toLowerCase();

    return (
      appointment.appointmentId?.toLowerCase().includes(value) ||
      appointment.patient?.fullName?.toLowerCase().includes(value) ||
      appointment.doctor?.fullName?.toLowerCase().includes(value)
    );
  })
  .map((appointment) => [
      appointment.appointmentId,
  appointment.patient?.fullName,
  appointment.doctor?.fullName,
  appointment.department,
  new Date(appointment.appointmentDate).toLocaleDateString(),
  appointment.appointmentTime,
  appointment.appointmentType,
  appointment.status,

  <div className="flex gap-2">
    <button
      className="rounded bg-blue-600 px-3 py-1 text-white"
      onClick={() => {
        setSelectedAppointment(appointment);
        setIsOpen(true);
      }}
    >
      Edit
    </button>

    <button
      className="rounded bg-red-600 px-3 py-1 text-white"
      onClick={async () => {
        if (!window.confirm("Delete this appointment?")) return;

try {
  const res = await api.delete(`/appointments/${appointment._id}`);

  console.log("Delete Success:", res.data);

  setRefresh(!refresh);
} catch (err) {
  console.log("Delete Error:", err.response?.data);
  alert(err.response?.data?.message || "Delete failed");
}
      }}
    >
      Delete
    </button>
  </div>,
])}
/>
}
      </PanelCard>
      
      <AddAppointmentModal
  isOpen={isOpen}
  appointment={selectedAppointment}
  onClose={() => {
    setIsOpen(false);
    setSelectedAppointment(null);
  }}
  onSuccess={() => {
    setRefresh(!refresh);
    setIsOpen(false);
    setSelectedAppointment(null);
  }}
/>

    </div>
  );
}
