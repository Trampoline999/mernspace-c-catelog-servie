import { checkSchema } from "express-validator";

const isNonEmptyObject = (value) => {
  if (value === null || typeof value !== "object" || Array.isArray(value)) {
    return false;
  }

  return Object.keys(value).length > 0;
};

/**
 * Validates the request body for product creation.
 */
export default checkSchema({
  name: {
    in: ["body"],
    trim: true,
    notEmpty: {
      errorMessage: "Product name is required",
    },
    isLength: {
      options: { min: 2, max: 100 },
      errorMessage: "Product name must be between 2 and 100 characters",
    },
  },

  description: {
    in: ["body"],
    trim: true,
    notEmpty: {
      errorMessage: "Product description is required",
    },
  },

  images: {
    in: ["body"],
    isArray: {
      options: { min: 1 },
      errorMessage: "Product images must contain at least one image",
    },
  },

  "images.*": {
    in: ["body"],
    isString: {
      errorMessage: "Each image must be a string",
    },
    trim: true,
    notEmpty: {
      errorMessage: "Image URL cannot be empty",
    },
  },

  priceConfiguration: {
    in: ["body"],
    custom: {
      options: isNonEmptyObject,
      errorMessage: "Price configuration must be a non-empty object",
    },
  },

  "priceConfiguration.*": {
    in: ["body"],
    custom: {
      options: isNonEmptyObject,
      errorMessage: "Each price configuration entry must be a non-empty object",
    },
  },

  "priceConfiguration.*.priceType": {
    in: ["body"],
    isIn: {
      options: [["base", "additional"]],
      errorMessage: "Price type must be either base or additional",
    },
  },

  "priceConfiguration.*.availableOptions": {
    in: ["body"],
    isArray: {
      options: { min: 1 },
      errorMessage: "Price available options must contain at least one option",
    },
  },

  "priceConfiguration.*.availableOptions.*": {
    in: ["body"],
    isString: {
      errorMessage: "Each price option must be a string",
    },
    trim: true,
    notEmpty: {
      errorMessage: "Price options cannot be empty",
    },
  },

  attributes: {
    in: ["body"],
    optional: true,
    isArray: {
      errorMessage: "Attributes must be an array",
    },
  },

  "attributes.*.name": {
    in: ["body"],
    trim: true,
    notEmpty: {
      errorMessage: "Attribute name is required",
    },
  },

  "attributes.*.value": {
    in: ["body"],
    trim: true,
    notEmpty: {
      errorMessage: "Attribute value is required",
    },
  },

  tenantId: {
    in: ["body"],
    trim: true,
    notEmpty: {
      errorMessage: "Tenant ID is required",
    },
  },

  category: {
    in: ["body"],
    optional: true,
    notEmpty: {
      errorMessage: "Category cannot be empty",
    },
  },

  isPublish: {
    in: ["body"],
    optional: true,
    isBoolean: {
      errorMessage: "isPublish must be a boolean",
    },
  },
});
