import React, { useState } from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { PanelCard } from "../components/Cards";
import { DataTable } from "../components/Tables";
import { PrimaryButton } from "../components/Buttons";
import { useApiData } from "../hooks/useApiData";
import Loader from "../components/Loader";
import AddBillModal from "../components/AddBillModal";
import api from "../services/api";
import { toast } from "react-toastify";
export default function Billing() {
  const [refresh, setRefresh] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedBill, setSelectedBill] = useState(null);
  const [viewBill, setViewBill] = useState(null);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const { data = [], loading, error } = useApiData("/bills", {
    refreshKey: refresh,
  });

  const filteredBills = data.filter((bill) => {
    const patientName = bill.patient?.fullName?.toLowerCase() || "";

    const matchesSearch = patientName.includes(
      search.toLowerCase()
    );

    const matchesStatus =
      statusFilter === "All" ||
      bill.paymentStatus === statusFilter;

    return matchesSearch && matchesStatus;
  });

function downloadPDF() {
  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.text("Hospital Management System", 14, 15);

doc.setFontSize(14);
doc.text("Billing Report", 14, 25);

doc.setFontSize(10);
doc.text(
  `Generated: ${new Date().toLocaleString()}`,
  14,
  32
);

autoTable(doc, {
  startY: 40,
    startY: 35,
    head: [["Invoice", "Patient", "Doctor", "Amount", "Status"]],
    body: filteredBills.map((bill) => [
      bill.invoiceNumber || "-",
      bill.patient?.fullName || "-",
      bill.doctor?.fullName || "-",
      `₹${bill.totalAmount}`,
      bill.paymentStatus,
    ]),
  });

const totalRevenue = filteredBills.reduce(
  (sum, bill) => sum + Number(bill.totalAmount || 0),
  0
);

doc.text(
  `Total Revenue: ₹${totalRevenue.toFixed(2)}`,
  14,
  doc.lastAutoTable.finalY + 10
);

  doc.save("Billing_Report.pdf");
}

  return (
        <div className="space-y-6">

      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

        <div>
          <h2 className="text-3xl font-bold">
            Billing Management
          </h2>

          <p className="text-gray-500">
            Manage hospital bills and payments
          </p>
        </div>

      <div className="flex gap-3">
  <button
    onClick={downloadPDF}
    className="rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700"
  >
    Export PDF
  </button>

  <PrimaryButton onClick={() => setIsOpen(true)}>
    + Add Bill
  </PrimaryButton>
</div>

      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

        <PanelCard title="Total Bills">
          <h2 className="text-3xl font-bold text-blue-600">
            {data.length}
          </h2>
        </PanelCard>

        <PanelCard title="Total Revenue">
          <h2 className="text-3xl font-bold text-green-600">
            ₹
            {data.reduce(
              (sum, bill) => sum + Number(bill.totalAmount || 0),
              0
            )}
          </h2>
        </PanelCard>

        <PanelCard title="Pending Bills">
          <h2 className="text-3xl font-bold text-red-600">
            {
              data.filter(
                (bill) => bill.paymentStatus === "Pending"
              ).length
            }
          </h2>
        </PanelCard>

      </div>

      {/* Search & Filter */}
      <div className="flex flex-col gap-4 rounded-xl border border-slate-700 bg-slate-900 p-4 md:flex-row md:items-center md:justify-between">

        <input
          type="text"
          placeholder="Search Patient..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-2 text-white placeholder:text-slate-400 md:w-80"
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
className="rounded-lg border border-slate-700 bg-slate-800 px-4 py-2 text-white md:w-56"
        >
          <option value="All">All Status</option>
          <option value="Paid">Paid</option>
          <option value="Pending">Pending</option>
          <option value="Failed">Failed</option>
        </select>

      </div>

      <PanelCard title="Bills">        {loading ? (
          <Loader />
        ) : error ? (
          <p className="text-center text-red-500">
            {error}
          </p>
        ) : filteredBills.length === 0 ? (
          <div className="py-10 text-center text-gray-500">
            No bills found.
          </div>
        ) : (
          <DataTable
            headers={[
              "Invoice",
              "Patient",
              "Doctor",
              "Amount",
              "Status",
              "Actions",
            ]}
            rows={filteredBills.map((bill) => [
              bill.invoiceNumber || "-",

              bill.patient?.fullName || "-",

              bill.doctor?.fullName || "-",

              `₹${Number(bill.totalAmount || 0).toFixed(2)}`,

              <span
                className={`rounded-full px-3 py-1 text-sm font-medium text-white ${
                  bill.paymentStatus === "Paid"
                    ? "bg-green-600"
                    : bill.paymentStatus === "Pending"
                    ? "bg-yellow-500"
                    : "bg-red-600"
                }`}
              >
                {bill.paymentStatus}
              </span>,

              <div className="flex gap-2">

                <button
  className="rounded-lg bg-green-600 px-3 py-1 text-white hover:bg-green-700"
  onClick={() => setViewBill(bill)}
>
  View
</button>

                <button
                  className="rounded-lg bg-blue-600 px-3 py-1 text-white hover:bg-blue-700"
                  onClick={() => {
                    setSelectedBill(bill);
                    setIsOpen(true);
                  }}
                >
                  Edit
                </button>

                <button
                  className="rounded-lg bg-red-600 px-3 py-1 text-white hover:bg-red-700"
                  onClick={async () => {
                    if (!window.confirm("Delete this bill?")) return;

                    try {
                      await api.delete(`/bills/${bill._id}`);
toast.success("Bill deleted successfully");
                      setRefresh(!refresh);
                    } catch (err) {
                      toast.error(
  err.response?.data?.message ||
  "Unable to delete bill"
);
                    }
                  }}
                >
                  Delete
                </button>

              </div>,
            ])}
          />
        )}

      </PanelCard>
            {/* Add / Edit Bill Modal */}
      <AddBillModal
        isOpen={isOpen}
        bill={selectedBill}
        onClose={() => {
          setIsOpen(false);
          setSelectedBill(null);
        }}
        onSuccess={() => {
          setRefresh(!refresh);
          setIsOpen(false);
          setSelectedBill(null);
        }}
      />
      {viewBill && (
  <div className="fixed inset-0 flex items-center justify-center bg-black/50">

    <div className="w-[650px] rounded-xl bg-slate-900 p-6">

      <h2 className="mb-4 text-2xl font-bold">
        Bill Details
      </h2>

      <p><b>Invoice:</b> {viewBill.invoiceNumber}</p>

      <p><b>Patient:</b> {viewBill.patient?.fullName}</p>

      <p><b>Doctor:</b> {viewBill.doctor?.fullName}</p>

      <p><b>Amount:</b> ₹{viewBill.totalAmount}</p>

      <p><b>Status:</b> {viewBill.paymentStatus}</p>

      <p><b>Payment Method:</b> {viewBill.paymentMethod}</p>

      <p>
        <b>Date:</b>{" "}
        {new Date(viewBill.createdAt).toLocaleDateString()}
      </p>

      <button
        onClick={() => setViewBill(null)}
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