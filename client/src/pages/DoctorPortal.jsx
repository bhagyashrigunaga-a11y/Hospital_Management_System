import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import MetricCard from '../components/dashboard/MetricCard';
import SectionCard from '../components/dashboard/SectionCard';
import SkeletonBlock from '../components/dashboard/SkeletonBlock';
import StatusBadge from '../components/dashboard/StatusBadge';
import { useApiData } from '../hooks/useApiData';
import { useAuth } from "../context/AuthContext";

const mockAppointments = [
  { id: 1, patient: 'Ava Thompson', time: '09:30', status: 'Confirmed', type: 'Checkup' },
  { id: 2, patient: 'Noah Lewis', time: '11:00', status: 'Pending', type: 'Follow-up' },
  { id: 3, patient: 'Mia Gomez', time: '13:15', status: 'Completed', type: 'Consultation' },
];

const mockPatients = [
  { id: 1, name: 'Ava Thompson', condition: 'Diabetes', status: 'Stable' },
  { id: 2, name: 'Noah Lewis', condition: 'Orthopedic', status: 'Monitoring' },
  { id: 3, name: 'Mia Gomez', condition: 'Respiratory', status: 'Recovered' },
];

export default function DoctorPortal() {
  const { user } = useAuth();
  const { data: appointments = [], loading: appointmentsLoading, error: appointmentsError } = useApiData('/appointments');
  const { data: patients = [], loading: patientsLoading, error: patientsError } = useApiData('/patients');
  const { data: prescriptions = [], loading: prescriptionsLoading, error: prescriptionsError } = useApiData('/prescriptions');
  const { data: bills = [], loading: billsLoading, error: billsError } = useApiData('/bills');
  const { data: labs = [], loading: labsLoading, error: labsError } = useApiData('/laboratory');
  const { data: doctors = [] } = useApiData('/doctors');

const todayAppointments = useMemo(() => {
  const today = new Date().toLocaleDateString();

  return appointments.filter((item) => {
    return (
      new Date(item.appointmentDate).toLocaleDateString() === today
    );
  });
}, [appointments]);

const upcomingAppointments = useMemo(() => {
  const today = new Date();

  return appointments.filter((item) => {
    return new Date(item.appointmentDate) > today;
  });
}, [appointments]);

  const patientList = useMemo(() => (patients.length ? patients : mockPatients).slice(0, 4), [patients]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">Doctor Portal</p>
          <h2 className="text-3xl font-semibold">Doctor Dashboard</h2>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard title="Today’s Appointments" value={todayAppointments.length} change="Prepared for review" icon="🗓️" tone="blue" />
        <MetricCard title="Upcoming Visits" value={upcomingAppointments.length} change="Next in queue" icon="⏰" tone="green" />
        <MetricCard title="Active Patients" value={patients.filter(patient => patient.status === "Active").length} change="Tracked this week" icon="🧑‍⚕️" tone="amber" />
        <MetricCard title="Pending Reports" value={
  labs.filter(
    (lab) =>
      lab.testStatus === "Pending" ||
      lab.testStatus === "In Progress"
  ).length
} change="Lab updates waiting" icon="🧪" tone="purple" />
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <SectionCard title="Today’s Appointments" subtitle="Appointments scheduled for today">
          {appointmentsLoading ? <div className="space-y-3">{[...Array(3)].map((_, index) => <SkeletonBlock key={index} className="h-12" />)}</div> : appointmentsError ? <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-300">{appointmentsError}</div> : (
            <div className="space-y-3">
              {todayAppointments.map((item) => (
                <div key={item.id || item._id} className="flex items-center justify-between rounded-2xl border border-slate-200 p-3 dark:border-slate-800">
                  <div>
<p className="font-medium">
  {item.patient?.fullName || "Unknown Patient"}
</p>
<p className="text-sm text-slate-500 dark:text-slate-400">
  {new Date(item.appointmentDate).toLocaleDateString()} • {item.type}
</p>
                  </div>
                  <StatusBadge status={item.status || 'Scheduled'} />
                </div>
              ))}
            </div>
          )}
        </SectionCard>

        <SectionCard title="Upcoming Appointments" subtitle="Next planned visits">
          {appointmentsLoading ? <div className="space-y-3">{[...Array(3)].map((_, index) => <SkeletonBlock key={index} className="h-12" />)}</div> : appointmentsError ? <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-300">{appointmentsError}</div> : (
            <div className="space-y-3">
              {upcomingAppointments.map((item) => (
                <div key={item.id || item._id} className="flex items-center justify-between rounded-2xl border border-slate-200 p-3 dark:border-slate-800">
                  <div>
<p className="font-medium">
{item.patient?.fullName || item.patient?.name || "Unknown Patient"}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{new Date(item.appointmentDate).toLocaleDateString()} • {item.type || 'Consultation'}</p>
                  </div>
                  <StatusBadge status={item.status || 'Scheduled'} />
                </div>
              ))}
            </div>
          )}
        </SectionCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <SectionCard title="Patient List" subtitle="Recent patient records">
          {patientsLoading ? <div className="space-y-3">{[...Array(3)].map((_, index) => <SkeletonBlock key={index} className="h-12" />)}</div> : patientsError ? <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-300">{patientsError}</div> : (
            <div className="space-y-3">
              {patientList.map((patient) => (
                <div key={patient.id || patient._id} className="rounded-2xl border border-slate-200 p-3 dark:border-slate-800">
                  <div className="flex items-center justify-between">
  <div>
    <p className="font-semibold">
      {patient.fullName}
    </p>

    <p className="text-xs text-slate-400">
      Age: {patient.age}
    </p>

    <p className="text-xs text-slate-400">
      Gender: {patient.gender}
    </p>

    <p className="text-xs text-slate-400">
      Blood Group: {patient.bloodGroup || "--"}
    </p>

    <p className="text-xs text-slate-400">
      Phone: {patient.phoneNumber}
    </p>
  </div>

  <StatusBadge status={patient.status} />
</div>
                </div>
              ))}
            </div>
          )}
        </SectionCard>

      <SectionCard
  title="Recent Prescriptions"
  subtitle="Latest prescriptions"
>
  {prescriptionsLoading ? (
    <SkeletonBlock className="h-20" />
  ) : prescriptionsError ? (
    <p className="text-red-500">{prescriptionsError}</p>
  ) : prescriptions.length === 0 ? (
    <p className="text-slate-500">No prescriptions found.</p>
  ) : (
    <div className="space-y-3">
      {prescriptions.slice(0, 5).map((item) => (
        <div
          key={item._id}
          className="rounded-xl border border-slate-200 p-3 dark:border-slate-700"
        >
          <p className="font-semibold">
            {item.patient?.fullName || "Unknown Patient"}
          </p>

          <p className="text-sm text-slate-500">
            Diagnosis: {item.diagnosis}
          </p>

          <p className="text-sm text-blue-600">
            Medicines:{" "}
            {item.medicines
              ?.map((med) => med.medicineName)
              .join(", ")}
          </p>
        </div>
      ))}
    </div>
  )}
</SectionCard>

        <SectionCard title="Laboratory & Billing" subtitle="Reports and payment status">
          {labsLoading || billsLoading ? <div className="space-y-3">{[...Array(2)].map((_, index) => <SkeletonBlock key={index} className="h-12" />)}</div> : (
            <div className="space-y-3">
              <div className="rounded-2xl border border-slate-200 p-3 dark:border-slate-800">
                <p className="font-medium">Lab Reports</p>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{labs.length ? `${labs.length} reports available` : 'No lab reports yet'}</p>
              </div>
              <div className="rounded-2xl border border-slate-200 p-3 dark:border-slate-800">
                <p className="font-medium">Billing</p>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{bills.length ? `${bills.length} billing entries available` : 'No billing data yet'}</p>
              </div>
            </div>
          )}
        </SectionCard>
      </div>

     
     
    </div>
  );
}
