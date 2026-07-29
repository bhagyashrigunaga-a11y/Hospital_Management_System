import React, { useState } from "react";
import { PanelCard } from "../components/Cards";
import { DataTable } from "../components/Tables";
import { PrimaryButton } from "../components/Buttons";
import { useApiData } from "../hooks/useApiData";
import Loader from "../components/Loader";
import AddPatientModal from "../components/AddPatientModal";
import api from "../services/api";
import { toast } from "react-toastify";

export default function Patients() {
  const [refresh, setRefresh] = useState(false);
const [isOpen, setIsOpen] = useState(false);
const [selectedPatient, setSelectedPatient] = useState(null);
const [search, setSearch] = useState("");
const [genderFilter, setGenderFilter] = useState("All");
const [statusFilter, setStatusFilter] = useState("All");
const [viewPatient, setViewPatient] = useState(null);

  const { data, loading, error } = useApiData("/patients", {
    refreshKey: refresh,
  });
async function deletePatient(id) {
  if (!window.confirm("Delete this patient?")) return;

  try {
    await api.delete(`/patients/${id}`);

    toast.success("Patient deleted successfully");

    setRefresh(!refresh);
  } catch (err) {
    toast.error(
      err.response?.data?.message ||
      "Unable to delete patient"
    );
  }
}
  return (
    <div className="space-y-6">

      <div className="flex items-center justify-between">

        <div>
          <p className="text-blue-600 text-sm uppercase">
            Records
          </p>

          <h2 className="text-3xl font-bold">
            Patients
          </h2>
        </div>

      <PrimaryButton onClick={() => setIsOpen(true)}>
  Add Patient
</PrimaryButton>

      </div>
<div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">

  <div className="rounded-xl bg-slate-800 p-4">
    <p className="text-slate-400">Total Patients</p>
    <h2 className="text-3xl font-bold">{data?.length || 0}</h2>
  </div>

  <div className="rounded-xl bg-slate-800 p-4">
    <p className="text-slate-400">Active Patients</p>
    <h2 className="text-3xl font-bold">
      {data?.filter(p => p.status === "Active").length || 0}
    </h2>
  </div>

  <div className="rounded-xl bg-slate-800 p-4">
    <p className="text-slate-400">Male Patients</p>
    <h2 className="text-3xl font-bold">
      {data?.filter(p => p.gender === "Male").length || 0}
    </h2>
  </div>

  <div className="rounded-xl bg-slate-800 p-4">
    <p className="text-slate-400">Female Patients</p>
    <h2 className="text-3xl font-bold">
      {data?.filter(p => p.gender === "Female").length || 0}
    </h2>
  </div>

</div>

      <PanelCard title="Patient Directory">
<div className="mb-4">
  <input
    type="text"
    placeholder="Search patient by name..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    className="w-full rounded-lg border border-slate-600 bg-slate-800 p-3 text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
  />
</div>
<div className="mb-4 flex gap-3">

  <select
    value={genderFilter}
    onChange={(e) => setGenderFilter(e.target.value)}
    className="rounded-lg border border-slate-600 bg-slate-800 px-3 py-2 text-white"
  >
    <option value="All">All Gender</option>
    <option value="Male">Male</option>
    <option value="Female">Female</option>
  </select>

  <select
    value={statusFilter}
    onChange={(e) => setStatusFilter(e.target.value)}
    className="rounded-lg border border-slate-600 bg-slate-800 px-3 py-2 text-white"
  >
    <option value="All">All Status</option>
    <option value="Active">Active</option>
    <option value="Inactive">Inactive</option>
  </select>

</div>
        {loading ? (
          <Loader />
        ) : error ? (
          <p className="text-red-500">{error}</p>
        ) : (
          <DataTable
            headers={[
  "Patient ID",
  "Name",
  "Age",
  "Gender",
  "Phone",
  "Status",
  "Actions",
]}
          rows={(data || [])
.filter((patient) => {

const matchesSearch =
patient.fullName
?.toLowerCase()
.includes(search.toLowerCase());

const matchesGender =
genderFilter === "All" ||
patient.gender === genderFilter;

const matchesStatus =
statusFilter === "All" ||
patient.status === statusFilter;

return (
matchesSearch &&
matchesGender &&
matchesStatus
);

})
  .map((patient) => [
  patient.patientId,
  patient.fullName,
  patient.age,
  patient.gender,
  patient.phoneNumber,
  <span
  className={`rounded-full px-3 py-1 text-xs font-semibold ${
    patient.status === "Active"
      ? "bg-green-100 text-green-700"
      : "bg-red-100 text-red-700"
  }`}
>
  {patient.status}
</span>,

 
 <div className="flex gap-2" key={patient._id}>
  <button
onClick={() => setViewPatient(patient)}
className="rounded bg-green-600 px-3 py-1 text-white hover:bg-green-700"
>
👁 View
</button>
    <button
      onClick={() => {
        setSelectedPatient(patient);
        setIsOpen(true);
      }}
      className="rounded bg-blue-600 px-3 py-1 text-white hover:bg-blue-700"
    >
      Edit
    </button>

    <button
      onClick={() => deletePatient(patient._id)}
      className="rounded bg-red-600 px-3 py-1 text-white hover:bg-red-700"
    >
      Delete
    </button>
  </div>,
])}
          />
          
        )}

      </PanelCard>
      <AddPatientModal
  isOpen={isOpen}
  patient={selectedPatient}
  onClose={() => {
    setIsOpen(false);
    setSelectedPatient(null);
  }}
  onSuccess={() => {
    setRefresh(!refresh);
    setIsOpen(false);
    setSelectedPatient(null);
  }}
/>
{viewPatient && (

<div className="fixed inset-0 flex items-center justify-center bg-black/50">

<div className="w-[700px] max-h-[90vh] overflow-y-auto rounded-xl bg-slate-900 p-6">

<h2 className="mb-4 text-2xl font-bold">
Patient Details
</h2>

<p><b>ID:</b> {viewPatient.patientId}</p>

<p><b>Name:</b> {viewPatient.fullName}</p>

<p><b>Age:</b> {viewPatient.age}</p>

<p><b>Gender:</b> {viewPatient.gender}</p>

<p><b>Blood Group:</b> {viewPatient.bloodGroup}</p>

<p><b>Phone:</b> {viewPatient.phoneNumber}</p>

<p><b>Status:</b> {viewPatient.status}</p>

<p><b>Email:</b> {viewPatient.email}</p>

<p><b>Address:</b> {viewPatient.address}</p>

<p><b>Emergency Contact:</b> {viewPatient.emergencyContact}</p>

<p><b>Assigned Doctor:</b> {viewPatient.assignedDoctor?.fullName || "Not Assigned"}</p>

<p><b>Medical History:</b></p>
<ul>
  {viewPatient.medicalHistory?.map((item, index) => (
    <li key={index}>• {item}</li>
  ))}
</ul>

<p><b>Allergies:</b></p>
<ul>
  {viewPatient.allergies?.map((item, index) => (
    <li key={index}>• {item}</li>
  ))}
</ul>

<p><b>Current Medications:</b></p>
<ul>
  {viewPatient.currentMedications?.map((item, index) => (
    <li key={index}>• {item}</li>
  ))}
</ul>

<button
onClick={()=>setViewPatient(null)}
className="mt-5 rounded bg-blue-600 px-4 py-2 text-white"
>
✖ Close
</button>

</div>

</div>

)}

    </div>
  );
}