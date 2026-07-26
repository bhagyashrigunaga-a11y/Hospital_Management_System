import mongoose from "mongoose";
import Medicine from "../models/medicine.model.js";
import ApiError from "../utils/apiError.js";

export async function getMedicines() {
  return await Medicine.find().sort({ createdAt: -1 });
}

export async function getMedicineById(id) {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, "Invalid medicine id");
  }

  const medicine = await Medicine.findById(id);

  if (!medicine) {
    throw new ApiError(404, "Medicine not found");
  }

  return medicine;
}

export async function createMedicine(data) {
  return await Medicine.create(data);
}

export async function updateMedicine(id, data) {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, "Invalid medicine id");
  }

  const medicine = await Medicine.findById(id);

  if (!medicine) {
    throw new ApiError(404, "Medicine not found");
  }

  Object.assign(medicine, data);

  await medicine.save();

  return medicine;
}

export async function deleteMedicine(id) {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, "Invalid medicine id");
  }

  const medicine = await Medicine.findByIdAndDelete(id);

  if (!medicine) {
    throw new ApiError(404, "Medicine not found");
  }

  return medicine;
}