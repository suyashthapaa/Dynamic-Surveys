import type { RequestHandler } from "express";
import type { ZodType } from "zod";
import { ApiError } from "../utils/api-output.util.js";

type ValidationSource = "body" | "params" | "query";

interface ValidateOptions {
  schema: ZodType;
  source?: ValidationSource;
}

export const validate =
  ({ schema, source = "body" }: ValidateOptions): RequestHandler =>
  (req, _res, next) => {
    const result = schema.safeParse(req[source]);
    if (!result.success) {
      next(
        new ApiError(
          400,
          "Validation failed",
          result.error.issues.map((issue) => ({
            path: issue.path.join("."),
            message: issue.message,
          })),
        ),
      );
      return;
    }

    // Express 5 exposes req.query as a getter, so only body is replaced with
    // the parsed (stripped/coerced) value. Params and query are validated only.
    if (source === "body") req.body = result.data;
    next();
  };
