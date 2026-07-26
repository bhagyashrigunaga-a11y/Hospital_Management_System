import React, { useMemo } from 'react';
import { StatCard, PanelCard } from '../components/Cards';
import { useApiData } from '../hooks/useApiData';

export default function ReceptionistDashboard() {
  const { data: patients, loading: patientsLoading } = useApiData('/patients');
  const { data: appointments, loading: appointmentsLoading } = useApiData('/appointments');

  const { data: bills = [], loading: billsLoading } = useApiData("/bills");

const todayAppointments = useMemo(() => {
  const today = new Date().toLocaleDateString();

  return (appointments || []).filter(
    (item) =>
      new Date(item.appointmentDate).toLocaleDateString() === today
  );
}, [appointments]);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">

  <StatCard
    title="Total Patients"
    value={patientsLoading ? "—" : patients?.length || 0}
    detail="Registered Patients"
    tone="blue"
  />

  <StatCard
    title="Today's Appointments"
    value={appointmentsLoading ? "—" : todayAppointments.length}
    detail="Today's Schedule"
    tone="green"
  />

  <StatCard
    title="Pending Bills"
    value={
      billsLoading
        ? "—"
        : bills.filter(
            (bill) => bill.paymentStatus === "Pending"
          ).length
    }
    detail="Awaiting Payment"
    tone="amber"
  />

  <StatCard
    title="New Registrations"
    value={
      patientsLoading
        ? "—"
        : patients.filter(
            (patient) =>
              new Date(patient.createdAt).toLocaleDateString() ===
              new Date().toLocaleDateString()
          ).length
    }
    detail="Registered Today"
    tone="purple"
  />

</div>
      <PanelCard title="Reception Desk">
        <div className="rounded-2xl border border-slate-200 p-4 text-sm text-slate-600 dark:border-slate-800 dark:text-slate-300">
          Receptionist dashboard is ready for check-ins, queue management, and appointment flow.
        </div>
      </PanelCard>
    </div>
  );
}
