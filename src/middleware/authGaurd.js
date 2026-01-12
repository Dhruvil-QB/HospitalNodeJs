import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import * as DatabaseHelper from "../common/baseRepository.js";
import { sendErrorResponse } from "../common/response.js";
import User from "../models/user.model.js";

// Configure dotenv
dotenv.config();

export const authGaurd = async (req, res, next) => {
  try {
    // Extract Token from Authorization Header
    const accessToken = req.headers["authorization"];
    const token = accessToken?.split("Bearer ")[1];
    // Check if Token Exists
    if (!token) {
      return sendErrorResponse(res, 401, "token does not Exist!!");
    }

    // Verify the JWT Token
    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);

    // Check if User Exists in Database
    const isUserExist = await User.findById(decoded._id);

    if (!isUserExist) {
      return sendErrorResponse(
        res,
        401,
        "Unauthorized Request. User does not exist."
      );
    }
    // Attach User to Request Object
    req.user = isUserExist;
    next();
  } catch (err) {
    // Error Handling
    if (err.name === "JsonWebTokenError") {
      return sendErrorResponse(
        res,
        err.statusCode ?? 401,
        "Unauthorized Request. Invalid token."
      );
    } else if (err.name === "TokenExpiredError") {
      return sendErrorResponse(
        res,
        err.statusCode ?? 401,
        "Unauthorized Request. Token expired."
      );
    }
    // General Error Handling
    return sendErrorResponse(
      res,
      err?.statusCode ?? 500,
      "Internal Server Error."
    );
  }
};

// Middleware For Authorization
export const validateRoleAccess =
  (roles = []) =>
  async (req, res, next) => {
    try {
      // check user role not included in access list and and if user role is not included in the list then send unauthorized response
      if (!roles.includes(req.user.role)) {
        return sendErrorResponse(res, 404, "Access Denied!!");
      }

      // Proceed to the next middleware if the user is authorized
      next();
    } catch (error) {
      throw {
        statusCode: error.status || 500,
        message: error.message || "error while IsAdmin!",
      };
    }
  };
