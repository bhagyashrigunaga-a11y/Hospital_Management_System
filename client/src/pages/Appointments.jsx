import React, { useState } from "react";
import { PanelCard } from '../components/Cards';
import { DataTable } from '../components/Tables';
import { PrimaryButton } from '../components/Buttons';
import { useApiData } from '../hooks/useApiData';
import Loader from '../components/Loader';
import AddAppointmentModal from "../components/AddAppointmentModal";
import api from "../services/api";
import { toast } from "react-toastify";

export default function Appointments() {
  const [refresh, setRefresh] = useState(false);
const [isOpen, setIsOpen] = useState(false);
const [selectedAppointment, setSelectedAppointment] = useState(null);
const [search, setSearch] = useState("");
const [statusFilter, setStatusFilter] = useState("All");
const [viewAppointment, setViewAppointment] = useState(null);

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
<div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">

  <div className="rounded-xl bg-slate-800 p-4">
    <p className="text-slate-400">Total Appointments</p>
    <h2 className="text-3xl font-bold">
      {data?.length || 0}
    </h2>
  </div>

  <div className="rounded-xl bg-slate-800 p-4">
    <p className="text-slate-400">Today's Appointments</p>
    <h2 className="text-3xl font-bold">
      {data?.filter(
        (a) =>
          new Date(a.appointmentDate).toLocaleDateString() ===
          new Date().toLocaleDateString()
      ).length || 0}
    </h2>
  </div>

  <div className="rounded-xl bg-slate-800 p-4">
    <p className="text-slate-400">Completed</p>
    <h2 className="text-3xl font-bold">
      {data?.filter(a => a.status === "Completed").length || 0}
    </h2>
  </div>

  <div className="rounded-xl bg-slate-800 p-4">
    <p className="text-slate-400">Pending</p>
    <h2 className="text-3xl font-bold">
      {data?.filter(a => a.status === "Pending").length || 0}
    </h2>
  </div>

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
<div className="mb-4">
  <select
    value={statusFilter}
    onChange={(e) => setStatusFilter(e.target.value)}
    className="rounded-lg border border-slate-600 bg-slate-800 px-3 py-2 text-white"
  >
    <option value="All">All Status</option>
    <option value="Pending">Pending</option>
    <option value="Confirmed">Confirmed</option>
    <option value="Completed">Completed</option>
    <option value="Cancelled">Cancelled</option>
  </select>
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

  const matchesSearch =
    appointment.appointmentId?.toLowerCase().includes(value) ||
    appointment.patient?.fullName?.toLowerCase().includes(value) ||
    appointment.doctor?.fullName?.toLowerCase().includes(value);

  const matchesStatus =
    statusFilter === "All" ||
    appointment.status === statusFilter;

  return matchesSearch && matchesStatus;

})
  .map((appointment) => [
      appointment.appointmentId,
  appointment.patient?.fullName,
  appointment.doctor?.fullName,
  appointment.department,
  new Date(appointment.appointmentDate).toLocaleDateString(),
  appointment.appointmentTime,
  appointment.appointmentType,
  <span
  className={`rounded-full px-3 py-1 text-xs font-semibold ${
    appointment.status === "Completed"
      ? "bg-green-100 text-green-700"
      : appointment.status === "Pending"
      ? "bg-yellow-100 text-yellow-700"
      : appointment.status === "Confirmed"
      ? "bg-blue-100 text-blue-700"
      : "bg-red-100 text-red-700"
  }`}
>
  {appointment.status}
</span>,

  <div className="flex gap-2">
    <button
  className="rounded bg-green-600 px-3 py-1 text-white hover:bg-green-700"
  onClick={() => setViewAppointment(appointment)}
>
  View
</button>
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
  await api.delete(`/appointments/${appointment._id}`);

  toast.success("Appointment deleted successfully");

  setRefresh(!refresh);
} catch (err) {
  toast.error(
    err.response?.data?.message ||
    "Unable to delete appointment"
  );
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

{viewAppointment && (
  <div className="fixed inset-0 flex items-center justify-center bg-black/50">

    <div className="w-[650px] rounded-xl bg-slate-900 p-6">

      <h2 className="mb-4 text-2xl font-bold">
        Appointment Details
      </h2>

      <p><b>Appointment ID:</b> {viewAppointment.appointmentId}</p>

      <p><b>Patient:</b> {viewAppointment.patient?.fullName}</p>

      <p><b>Doctor:</b> {viewAppointment.doctor?.fullName}</p>

      <p><b>Department:</b> {viewAppointment.department}</p>

      <p>
        <b>Date:</b>{" "}
        {new Date(viewAppointment.appointmentDate).toLocaleDateString()}
      </p>

      <p><b>Time:</b> {viewAppointment.appointmentTime}</p>

      <p><b>Type:</b> {viewAppointment.appointmentType}</p>

      <p><b>Status:</b> {viewAppointment.status}</p>

      <button
        onClick={() => setViewAppointment(null)}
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
