import mongoose from "mongoose";

const priceConfigurationSchema = new mongoose.Schema(
  {
    priceType: {
      type: String,
      enum: ["base", "additional"],
      required: true,
    },
    availableOptions: {
      type: [String],
      required: true,
    },
  },
  { _id: false },
);

const attributesSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    widgetType: {
      type: String,
      enum: ["switch", "radio"],
      required: true,
    },
    defaultValue: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },
    availableOptions: {
      type: [String],
      required: true,
    },
  },
  { _id: false },
);


const categorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    priceConfiguration: {
      type: Map,
      of: priceConfigurationSchema,
      required: true
    },
    attributes: {
      type: [attributesSchema],
      required: true,
    },
  },
  { timestamps: true },
);


export default mongoose.model("Category", categorySchema);
