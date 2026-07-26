import Doctor from "../models/doctor.model.js";
import Patient from "../models/patient.model.js";
import Appointment from "../models/appointment.model.js";
import Bill from "../models/bill.model.js";
import Medicine from "../models/medicine.model.js";
import LaboratoryTest from "../models/laboratory.model.js";

export async function getDashboard() {
  const totalDoctors = await Doctor.countDocuments();
  const totalPatients = await Patient.countDocuments();
  const totalAppointments = await Appointment.countDocuments();
  const totalBills = await Bill.countDocuments();

  const totalMedicines = await Medicine.countDocuments();

const totalLaboratoryTests =
  await LaboratoryTest.countDocuments();

const bills = await Bill.find();

const totalRevenue = bills.reduce(
  (sum, bill) => sum + (bill.totalAmount || 0),
  0
);

const recentAppointments = await Appointment.find()
  .populate("patient", "fullName")
  .populate("doctor", "fullName")
  .sort({ createdAt: -1 })
  .limit(5);

  const today = new Date();
today.setHours(0, 0, 0, 0);

const upcomingAppointments = await Appointment.find({
  appointmentDate: { $gte: today },
})
  .populate("patient", "fullName")
  .populate("doctor", "fullName")
  .sort({
    appointmentDate: 1,
    appointmentTime: 1,
  })
  .limit(5);


    const appointmentStatus = await Appointment.aggregate([
  {
    $group: {
      _id: "$status",
      count: { $sum: 1 },
    },
  },
]);

const billStatus = await Bill.aggregate([
  {
    $group: {
      _id: "$paymentStatus",
      count: { $sum: 1 },
    },
  },
]);

return {
  totalDoctors,
  totalPatients,
  totalAppointments,
  totalBills,
  totalMedicines,
  totalLaboratoryTests,
  totalRevenue,
  recentAppointments,
  upcomingAppointments,
  appointmentStatus,
  billStatus,
};
}