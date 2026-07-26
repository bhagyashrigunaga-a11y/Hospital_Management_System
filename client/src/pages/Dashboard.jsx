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
