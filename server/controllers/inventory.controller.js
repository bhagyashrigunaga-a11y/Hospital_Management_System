import asyncHandler from "../utils/asyncHandler.js";
import * as inventoryService from "../services/inventory.service.js";
import ApiResponse from "../utils/apiResponse.js";

export const getInventoryItems = asyncHandler(async (req, res) => {
  const items = await inventoryService.getInventoryItems();

  res
    .status(200)
    .json(new ApiResponse(200, items, "Inventory fetched successfully"));
});

export const getInventoryItemById = asyncHandler(async (req, res) => {
  const item = await inventoryService.getInventoryItemById(req.params.id);

  res
    .status(200)
    .json(new ApiResponse(200, item, "Inventory item fetched successfully"));
});

export const createInventoryItem = asyncHandler(async (req, res) => {
  const item = await inventoryService.createInventoryItem(req.body);

  res
    .status(201)
    .json(new ApiResponse(201, item, "Inventory item created successfully"));
});

export const updateInventoryItem = asyncHandler(async (req, res) => {
  const item = await inventoryService.updateInventoryItem(
    req.params.id,
    req.body
  );

  res
    .status(200)
    .json(new ApiResponse(200, item, "Inventory item updated successfully"));
});

export const deleteInventoryItem = asyncHandler(async (req, res) => {
  const item = await inventoryService.deleteInventoryItem(req.params.id);

  res
    .status(200)
    .json(new ApiResponse(200, item, "Inventory item deleted successfully"));
});