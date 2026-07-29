import { useState, useEffect } from "react";
import api from "../services/api";
import { PrimaryButton, SecondaryButton } from "./Buttons";
import { toast } from "react-toastify";

const initialForm = {
  patient: "",
  doctor: "",
  appointment: "",
  testName: "",
  testCategory: "",
  sampleType: "",
  testStatus: "Pending",
  result: "",
  normalRange: "",
  remarks: "",
};

export default function AddlaboratoryTestModal({
  isOpen,
  laboratoryTest,
  onClose,
  onSuccess,
}) {
  const [form, setForm] = useState(initialForm);

  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isOpen) return;

    loadData();
  }, [isOpen]);

  useEffect(() => {
 if (laboratoryTest) {
  setForm({
    patient: laboratoryTest.patient?._id || "",
    doctor: laboratoryTest.doctor?._id || "",
    appointment: laboratoryTest.appointment?._id || "",
    testName: laboratoryTest.testName || "",
    testCategory: laboratoryTest.testCategory || "",
    sampleType: laboratoryTest.sampleType || "",
    testStatus: laboratoryTest.testStatus || "Pending",
    result: laboratoryTest.result || "",
    normalRange: laboratoryTest.normalRange || "",
    remarks: laboratoryTest.remarks || "",
  });
} else {
  setForm(initialForm);
}
  }, [laboratoryTest]);
    async function loadData() {
    try {
      const patientRes = await api.get("/patients");
      const doctorRes = await api.get("/doctors");
      const appointmentRes = await api.get("/appointments");

      setPatients(patientRes.data.data || []);
      setDoctors(doctorRes.data.data || []);
      setAppointments(appointmentRes.data.data || []);
    } catch (err) {
      console.error(err);
    }
  }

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
      setError("");

      if (laboratoryTest) {
        await api.put(
  `/laboratory/${laboratoryTest._id}`,
  form
);

        toast.success("Laboratory Test updated successfully");
      } else {
await api.post("/laboratory", form);

        alert("laboratoryTest created successfully");
      }

      setForm(initialForm);

      if (onSuccess) {
        onSuccess();
      }

      onClose();
    } catch (err) {
      const message =
  err.response?.data?.message ||
  "Unable to save laboratory test";

setError(message);
toast.error(message);

    } finally {
      setLoading(false);
    }
  }

  if (!isOpen) return null;
    return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 p-6">
      <div className="mx-auto my-10 w-full max-w-6xl rounded-2xl border border-slate-700 bg-slate-900 p-8 text-white shadow-2xl max-h-[90vh] overflow-y-auto">

        <h2 className="mb-6 text-3xl font-bold">
{laboratoryTest
  ? "Edit Laboratory Test"
  : "Add Laboratory Test"}
          </h2>

        {error && (
          <div className="mb-5 rounded-lg border border-red-500 bg-red-900/30 p-3">
            {error}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-2 gap-5"
        >

          {/* Patient */}
          <select
            name="patient"
            value={form.patient}
            onChange={handleChange}
            className="rounded-lg border border-slate-600 bg-slate-800 p-3"
            required
          >
            <option value="">Select Patient</option>

            {patients.map((patient) => (
              <option
                key={patient._id}
                value={patient._id}
              >
                {patient.fullName}
              </option>
            ))}
          </select>

          {/* Doctor */}
          <select
            name="doctor"
            value={form.doctor}
            onChange={handleChange}
            className="rounded-lg border border-slate-600 bg-slate-800 p-3"
            required
          >
            <option value="">Select Doctor</option>

            {doctors.map((doctor) => (
              <option
                key={doctor._id}
                value={doctor._id}
              >
                {doctor.fullName}
              </option>
            ))}
          </select>

          {/* Appointment */}
          <select
            name="appointment"
            value={form.appointment}
            onChange={handleChange}
            className="rounded-lg border border-slate-600 bg-slate-800 p-3"
            required
          >
            <option value="">
              Select Appointment
            </option>

            {appointments.map((appointment) => (
              <option
                key={appointment._id}
                value={appointment._id}
              >
                {appointment.appointmentId}
              </option>
            ))}
          </select>

     <input
  type="text"
  name="testName"
  placeholder="Test Name"
  value={form.testName}
  onChange={handleChange}
  className="rounded-lg border border-slate-600 bg-slate-800 p-3"
  required
/>

<input
  type="text"
  name="testCategory"
  placeholder="Test Category"
  value={form.testCategory}
  onChange={handleChange}
  className="rounded-lg border border-slate-600 bg-slate-800 p-3"
  required
/>

<input
  type="text"
  name="sampleType"
  placeholder="Sample Type"
  value={form.sampleType}
  onChange={handleChange}
  className="rounded-lg border border-slate-600 bg-slate-800 p-3"
  required
/>

<select
  name="testStatus"
  value={form.testStatus}
  onChange={handleChange}
  className="rounded-lg border border-slate-600 bg-slate-800 p-3"
>
  <option value="Pending">Pending</option>
  <option value="In Progress">In Progress</option>
  <option value="Completed">Completed</option>
  <option value="Cancelled">Cancelled</option>
</select>

<input
  type="text"
  name="normalRange"
  placeholder="Normal Range"
  value={form.normalRange}
  onChange={handleChange}
  className="rounded-lg border border-slate-600 bg-slate-800 p-3"
/>

<input
  type="text"
  name="result"
  placeholder="Result"
  value={form.result}
  onChange={handleChange}
  className="rounded-lg border border-slate-600 bg-slate-800 p-3"
/>

<textarea
  name="remarks"
  rows="4"
  placeholder="Remarks"
  value={form.remarks}
  onChange={handleChange}
  className="col-span-2 rounded-lg border border-slate-600 bg-slate-800 p-3"
/>
<div className="col-span-2 mt-6 flex justify-end gap-4">
  <SecondaryButton
    type="button"
    onClick={() => {
      setForm(initialForm);
      setError("");
      onClose();
    }}
  >
    Cancel
  </SecondaryButton>

  <PrimaryButton
    type="submit"
    disabled={loading}
  >
    {loading
      ? "Saving..."
      : laboratoryTest
      ? "Update Laboratory Test"
      : "Create Laboratory Test"}
  </PrimaryButton>
</div>
        </form>

      </div>

    </div>
  );
} 
