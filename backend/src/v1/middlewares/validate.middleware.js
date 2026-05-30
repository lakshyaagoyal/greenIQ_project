import createError from "http-errors";

/**
 * Validates request data against a Zod schema.
 *
 * @param {import("zod").ZodSchema} schema - Zod schema to validate against
 * @param {"body" | "query" | "params"} source - Which part of the request to validate
 * @returns {import("express").RequestHandler} Express middleware
 */
export const validate = (schema, source = "body") => {
  return (req, _res, next) => {
    const result = schema.safeParse(req[source]);
    if (!result.success) {
      const errors = result.error.errors.map((e) => ({
        field: e.path.join("."),
        message: e.message,
      }));
      return next(createError(400, { errors }));
    }
    // Replace with parsed (coerced/transformed) value
    req[source] = result.data;
    next();
  };
};
