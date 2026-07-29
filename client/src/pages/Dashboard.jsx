import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar, Pie } from "react-chartjs-2";
import { StatCard, PanelCard } from '../components/Cards';
import {
  UserPlus,
  CalendarPlus,
  Receipt,
  Pill,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import { DataTable } from '../components/Tables';
import { useApiData } from "../hooks/useApiData";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
);

export default function Dashboard() {
  const { data, loading, error } = useApiData("/dashboard");
  const navigate = useNavigate();
  const currentHour = new Date().getHours();

const greeting =
  currentHour < 12
    ? "Good Morning"
    : currentHour < 17
    ? "Good Afternoon"
    : currentHour < 21
    ? "Good Evening"
    : "Good Night";
  const appointmentChartData = {
  labels: (data?.appointmentStatus || []).map((item) => item._id),
  datasets: [
    {
      label: "Appointments",
      data: (data?.appointmentStatus || []).map(
        (item) => item.count
      ),
      backgroundColor: [
        "#3b82f6",
        "#22c55e",
        "#f59e0b",
        "#ef4444",
      ],
    },
  ],
};

const billChartData = {
  labels: (data?.billStatus || []).map((item) => item._id),
  datasets: [
    {
      data: (data?.billStatus || []).map(
        (item) => item.count
      ),
      backgroundColor: [
        "#22c55e",
        "#f59e0b",
        "#ef4444",
      ],
    },
  ],
};

  return (
    <div className="space-y-6">
      <PanelCard>
  <div className="flex items-center justify-between">

    <div>
      <h2 className="text-3xl font-bold">
        👋 {greeting}
      </h2>

      <p className="mt-2 text-slate-500 dark:text-slate-400">
        Welcome to Hospital Management System Dashboard
      </p>
    </div>

    <div className="text-right">
      <p className="text-sm text-slate-500">
        Today
      </p>

      <h3 className="text-xl font-semibold">
        {new Date().toLocaleDateString()}
      </h3>
    </div>

  </div>
</PanelCard>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
  title="Doctors"
  value={loading ? "..." : data?.totalDoctors || 0}
  detail="Total Doctors"
  tone="blue"
/>

<StatCard
  title="Patients"
  value={loading ? "..." : data?.totalPatients || 0}
  detail="Total Patients"
  tone="green"
/>

<StatCard
  title="Appointments"
  value={loading ? "..." : data?.totalAppointments || 0}
  detail="Total Appointments"
  tone="amber"
/>

<StatCard
  title="Bills"
  value={loading ? "..." : data?.totalBills || 0}
  detail="Total Bills"
  tone="rose"
/>
<StatCard
  title="Revenue"
  value={loading ? "..." : `₹${data?.totalRevenue || 0}`}
  detail="Total Revenue"
  tone="green"
/>

<StatCard
  title="Medicines"
  value={loading ? "..." : data?.totalMedicines || 0}
  detail="Available Medicines"
  tone="blue"
/>

<StatCard
  title="Lab Tests"
  value={loading ? "..." : data?.totalLaboratoryTests || 0}
  detail="Laboratory Tests"
  tone="amber"
/>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <PanelCard title="Care Operations Snapshot" action={<span className="text-sm text-slate-500">Live preview</span>}>
          <div className="grid gap-4 md:grid-cols-3">
           <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800">
  <p className="text-sm text-slate-500 dark:text-slate-400">
    Pending Appointments
  </p>
  <p className="mt-2 text-2xl font-semibold">
    {data?.appointmentStatus?.find(a => a._id === "Pending")?.count || 0}
  </p>
</div>
            <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800">
  <p className="text-sm text-slate-500 dark:text-slate-400">
    Completed Appointments
  </p>
  <p className="mt-2 text-2xl font-semibold">
    {data?.appointmentStatus?.find(a => a._id === "Completed")?.count || 0}
  </p>
</div>
            <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800">
  <p className="text-sm text-slate-500 dark:text-slate-400">
    Paid Bills
  </p>
  <p className="mt-2 text-2xl font-semibold">
    {data?.billStatus?.find(b => b._id === "Paid")?.count || 0}
  </p>
</div>
          </div>
        </PanelCard>

        <PanelCard title="Upcoming Schedule" action={<span className="text-sm text-blue-600">Today</span>}>
          <ul className="space-y-3 text-sm text-slate-300">
  {(data?.upcomingAppointments || []).map((appointment) => (
    <li
      key={appointment._id}
      className="rounded-xl border border-slate-700 p-3"
    >
      {appointment.appointmentTime} —{" "}
      {appointment.doctor?.fullName} with{" "}
      {appointment.patient?.fullName}
    </li>
  ))}
</ul>
        </PanelCard>
      </div>
<div className="grid gap-6 md:grid-cols-2">

  <PanelCard title="Appointment Status">
    <Bar data={appointmentChartData} />
  </PanelCard>

  <PanelCard title="Bill Payment Status">
    <Pie data={billChartData} />
  </PanelCard>

</div>


<PanelCard title="Quick Actions">
  <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">

    <button
      onClick={() => navigate("/patients")}
      className="rounded-xl bg-blue-600 p-5 text-white hover:bg-blue-700"
    >
      <UserPlus className="mx-auto mb-2" size={28} />
      <p className="font-semibold">Add Patient</p>
    </button>

    <button
      onClick={() => navigate("/appointments")}
      className="rounded-xl bg-green-600 p-5 text-white hover:bg-green-700"
    >
      <CalendarPlus className="mx-auto mb-2" size={28} />
      <p className="font-semibold">Book Appointment</p>
    </button>

    <button
      onClick={() => navigate("/billing")}
      className="rounded-xl bg-yellow-600 p-5 text-white hover:bg-yellow-700"
    >
      <Receipt className="mx-auto mb-2" size={28} />
      <p className="font-semibold">Generate Bill</p>
    </button>

    <button
      onClick={() => navigate("/prescriptions")}
      className="rounded-xl bg-purple-600 p-5 text-white hover:bg-purple-700"
    >
      <Pill className="mx-auto mb-2" size={28} />
      <p className="font-semibold">Add Prescription</p>
    </button>

  </div>
</PanelCard>
      <PanelCard title="Recent Appointments">
       
     <DataTable
  headers={["Patient", "Doctor", "Time", "Status"]}
rows={(data?.recentAppointments || []).map((appointment) => [
      appointment.patient?.fullName || "-",
    appointment.doctor?.fullName || "-",
    appointment.appointmentTime,
    appointment.status,
  ])}
/>
      </PanelCard>
    </div>
  );
}
