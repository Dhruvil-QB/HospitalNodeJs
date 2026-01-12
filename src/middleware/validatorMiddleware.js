// validation middleware for validating request payloads using Joi
import { sendErrorResponse } from "../common/response.js";
import path from "path";
import fs from "fs";
import { deleteFiles } from "../common/deleteFiles.js";

export const payloadValidate = (schema) => {
  return async (req, res, next) => {
    const { error } = schema?.validate(req.body || {}, {
      abortEarly: false,
    });
    if (error) {
      const errorMessages = error.details.map((err) => err.message);
      if (req.body && req.body.mediaUrls && req.body.mediaUrls.length > 0) {
        await deleteFiles(req.body.mediaUrls);
      }
      return sendErrorResponse(res, 400, errorMessages[0]);
    }
    next();
  };
};
