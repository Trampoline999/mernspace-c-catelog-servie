import { checkSchema } from "express-validator";

const hasValue = (value) => value !== undefined && value !== null;

const isNonEmptyObject = (value) => {
  if (value === null || typeof value !== "object" || Array.isArray(value)) {
    return false;
  }

  // express-validator exposes custom values as `any`; the type guard above
  // guarantees that this value is a plain object before reading its keys.
  // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
  return Object.keys(value).length > 0;
};

export const priceConfigurationRules = {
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
};

export const attributesRules = {
  "attributes.*.name": {
    in: ["body"],
    trim: true,
    notEmpty: {
      errorMessage: "Attribute name is required",
    },
    isLength: {
      options: { min: 2, max: 100 },
      errorMessage: "Attribute name must be between 2 and 100 characters",
    },
  },

  "attributes.*.widgetType": {
    in: ["body"],
    isIn: {
      options: [["switch", "radio"]],
      errorMessage: "Widget type must be either switch or radio",
    },
  },

  "attributes.*.defaultValue": {
    in: ["body"],
    custom: {
      options: hasValue,
      errorMessage: "Attribute default value is required",
    },
  },

  "attributes.*.availableOptions": {
    in: ["body"],
    isArray: {
      options: { min: 1 },
      errorMessage: "Attribute available options must contain at least one option",
    },
  },

  "attributes.*.availableOptions.*": {
    in: ["body"],
    isString: {
      errorMessage: "Each attribute option must be a string",
    },
    trim: true,
    notEmpty: {
      errorMessage: "Attribute options cannot be empty",
    },
  },
};

export const nameRule = {
  in: ["body"],
  trim: true,
  notEmpty: {
    errorMessage: "Category name is required",
  },
  isLength: {
    options: { min: 2, max: 100 },
    errorMessage: "Category name must be between 2 and 100 characters",
  },
};

export const priceConfigurationRule = {
  in: ["body"],
  custom: {
    options: isNonEmptyObject,
    errorMessage: "Price configuration must be a non-empty object",
  },
};

export const attributesRule = {
  in: ["body"],
  isArray: {
    options: { min: 1 },
    errorMessage: "Attributes must contain at least one item",
  },
};

/**
 * Validates the request body for POST /categories.
 *
 * Expected shape:
 * {
 *   name: "Pizza",
 *   priceConfiguration: {
 *     size: {
 *       priceType: "base",
 *       availableOptions: ["small", "large"]
 *     }
 *   },
 *   attributes: [
 *     {
 *       name: "Spice level",
 *       widgetType: "radio",
 *       defaultValue: "medium",
 *       availableOptions: ["mild", "medium", "hot"]
 *     }
 *   ]
 * }
 */
export default checkSchema({
  name: nameRule,
  priceConfiguration: priceConfigurationRule,
  ...priceConfigurationRules,
  attributes: attributesRule,
  ...attributesRules,
});
