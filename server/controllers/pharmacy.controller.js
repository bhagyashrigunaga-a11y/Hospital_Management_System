import asyncHandler from "../utils/asyncHandler.js";
import * as pharmacyService from "../services/pharmacy.service.js";
import ApiResponse from "../utils/apiResponse.js";

export const getMedicines = asyncHandler(async (req, res) => {
  const medicines = await pharmacyService.getMedicines();

  res
    .status(200)
    .json(new ApiResponse(200, medicines, "Medicines fetched successfully"));
});

export const getMedicineById = asyncHandler(async (req, res) => {
  const medicine = await pharmacyService.getMedicineById(req.params.id);

  res
    .status(200)
    .json(new ApiResponse(200, medicine, "Medicine fetched successfully"));
});

export const createMedicine = asyncHandler(async (req, res) => {
  const medicine = await pharmacyService.createMedicine(req.body);

  res
    .status(201)
    .json(new ApiResponse(201, medicine, "Medicine created successfully"));
});

export const updateMedicine = asyncHandler(async (req, res) => {
  const medicine = await pharmacyService.updateMedicine(
    req.params.id,
    req.body
  );

  res
    .status(200)
    .json(new ApiResponse(200, medicine, "Medicine updated successfully"));
});

export const deleteMedicine = asyncHandler(async (req, res) => {
  const medicine = await pharmacyService.deleteMedicine(req.params.id);

  res
    .status(200)
    .json(new ApiResponse(200, medicine, "Medicine deleted successfully"));
});