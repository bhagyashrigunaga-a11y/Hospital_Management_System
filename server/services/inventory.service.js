import mongoose from "mongoose";
import Inventory from "../models/inventory.model.js";
import ApiError from "../utils/apiError.js";

export async function getInventoryItems() {
  return await Inventory.find().sort({ createdAt: -1 });
}

export async function getInventoryItemById(id) {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, "Invalid inventory id");
  }

  const item = await Inventory.findById(id);

  if (!item) {
    throw new ApiError(404, "Inventory item not found");
  }

  return item;
}

export async function createInventoryItem(data) {
  return await Inventory.create(data);
}

export async function updateInventoryItem(id, data) {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, "Invalid inventory id");
  }

  const item = await Inventory.findById(id);

  if (!item) {
    throw new ApiError(404, "Inventory item not found");
  }

  Object.assign(item, data);

  await item.save();

  return item;
}

export async function deleteInventoryItem(id) {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, "Invalid inventory id");
  }

  const item = await Inventory.findByIdAndDelete(id);

  if (!item) {
    throw new ApiError(404, "Inventory item not found");
  }

  return item;
}