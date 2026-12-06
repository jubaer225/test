import type { ErrorRequestHandler } from "express";
import { ZodError } from "zod";
import { AppError } from "../shared/error/AppError.js";

export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  if (res.headersSent) {
    return _next(error);
  }

  let statusCode = 500;
  let message = "Internal Server Error";

  if (error instanceof AppError) {
    statusCode = error.statusCode;
    message = error.message;
  } else if (error instanceof ZodError) {
    statusCode = 400;
    message = error.issues
      .map((issue) => `${issue.path.join(".") || "body"}: ${issue.message}`)
      .join(", ");
  } else if (error?.name === "CastError") {
    statusCode = 400;
    const field = error.path || "id";
    message = `Invalid ${field}: ${error.value ?? ""}`;
  } else if (error?.code === 11000) {
    statusCode = 400;
    const keys = Object.keys(error.keyValue ?? error.keyPattern ?? {});
    const field = keys[0] || "field";
    message = `Duplicate value in ${field}, please choose another value`;
  } else if (error instanceof Error) {
    console.error("Unhandled error:", error);
    if (process.env.NODE_ENV !== "production") {
      message = error.message;
    }
  } else {
    console.error("Unhandled non-error rejection:", error);
  }

  res.status(statusCode).json({
    success: false,
    message,
  });
};