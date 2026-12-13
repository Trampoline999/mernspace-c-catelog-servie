import mongoose from "mongoose";
import { type } from "os";


const attributesSchema = new mongoose.Schema({
  name: {
    type: "String",

  },
  value: {
    type: "String"
  }
}, {
  _id: false
})

const priceConfigurationSchema = new mongoose.Schema({
  priceType: {
    type: "String",
    enum: ["base", "additional"],
    required: true

  },
  availableOptions:
  {
    type: ["String"],
    required: true
  },
},
  {
    _id: false
  })


const productSchema = new mongoose.Schema({
  name: {
    type: "String",
    required: true
  },

  description: {
    type: "String",
    required: true
  },
  image: {
    type: "String",
    required: true
  },

  priceConfiguration: {
    type: Map,
    of: priceConfigurationSchema,
    required: true
  },

  attributes: {
    type: [attributesSchema]
  },

  tenantId: {
    type: "String",
    required: true
  },

  categoryId: {
    type: mongoose.Schema.Types.Mixed,
    ref: "Category"
  },

  isPublish: {
    type: "boolean",
    required: false,
    default: false,
  },

}, { timestamps: true, })

export default mongoose.model("Product", productSchema)