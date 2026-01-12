import express from "express";
import authRoutesList from "../config/authRoutes.config.js";
import * as AuthController from "../controller/auth.controller.js";

const authRoutes = express.Router();

authRoutes.post(
  authRoutesList.login,
  // payloadValidate(loginAuthValidation),
  AuthController.loginController
);
authRoutes.post(
  authRoutesList.create,
  // payloadValidate(loginAuthValidation),
  AuthController.createUser
);

export default authRoutes;
