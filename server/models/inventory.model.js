import mongoose from "mongoose";

const { Schema } = mongoose;

const inventorySchema = new Schema(
  {
    itemId: {
      type: String,
      unique: true,
      trim: true,
    },
    itemName: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
      trim: true,
    },
    quantity: {
      type: Number,
      required: true,
      min: 0,
    },
    location: {
      type: String,
      required: true,
      trim: true,
    },
    supplier: {
      type: String,
      required: true,
      trim: true,
    },
    purchaseDate: {
      type: Date,
      required: true,
    },
    description: {
      type: String,
      default: "",
      trim: true,
    },
    status: {
      type: String,
      enum: ["Available", "Low Stock", "Out of Stock"],
      default: "Available",
    },
  },
  {
    timestamps: true,
  }
);

inventorySchema.pre("save", async function (next) {
  if (!this.isNew || this.itemId) return next();

  const count = await this.constructor.countDocuments();
  this.itemId = `INV-${String(count + 1).padStart(6, "0")}`;

  next();
});

inventorySchema.pre("save", function (next) {
  if (this.quantity <= 0) {
    this.status = "Out of Stock";
  } else if (this.quantity <= 10) {
    this.status = "Low Stock";
  } else {
    this.status = "Available";
  }

  next();
});

const Inventory = mongoose.model("Inventory", inventorySchema);

export default Inventory;