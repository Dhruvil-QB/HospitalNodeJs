import { constants } from "../common/constant.js";
import * as authService from "../service/auth.service.js";
import { sendErrorResponse } from "../common/response.js";

const authConstant = constants.Auth;
const userConstant = constants.User;

export const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await authService.login({ email, password });

    if (user && user.token) {
      return res.status(200).json({
        success: true,
        statusCode: 200,
        message: authConstant.USER_LOGGED_IN,
        token: user.token,
      });
    }
    // If login fails, send an error response
    return sendErrorResponse(res, 401, authConstant.INVALID_EMAIL_PASSWORD);
  } catch (error) {
    return sendErrorResponse(
      res,
      error.statusCode ? error.statusCode : 500,
      error.message ? error.message : error || userConstant.SERVER_ERROR
    );
  }
};

export const createUser = async (req, res) => {
  try {
    const result = await authService.createUser(req.body);
    return res.status(result.statusCode || 201).json({
      success: true,
      statusCode: result.statusCode,
      message: result.message,
      details: result.details || null,
    });
  } catch (error) {
    return sendErrorResponse(
      res,
      error.statusCode ? error.statusCode : 500,
      error.message ? error.message : error || userConstant.SERVER_ERROR
    );
  }
};
