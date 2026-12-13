import { checkSchema } from "express-validator";
import {
  attributesRule,
  attributesRules,
  nameRule,
  priceConfigurationRule,
  priceConfigurationRules,
} from "./category-validator.js";

/**
 * Validates the request body for PUT /categories/:id.
 */
export default checkSchema({
  name: {
    ...nameRule,
    optional: true,
  },

  priceConfiguration: {
    ...priceConfigurationRule,
    optional: true,
  },

  ...priceConfigurationRules,

  attributes: {
    ...attributesRule,
    optional: true,
  },

  ...attributesRules,
});
