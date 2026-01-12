import express from "express";
import apiRoutesList from "../config/apiRoutes.config.js";
import * as AuthController from "../controller/appointment.controller.js";
import { authGaurd } from "../middleware/authGaurd.js";

const apiRoutes = express.Router();

apiRoutes.post(
  apiRoutesList.create,
  authGaurd,
  // payloadValidate(loginAuthValidation),
  AuthController.createAppointment
);
apiRoutes.put(
  apiRoutesList.edit,
  authGaurd,
  // payloadValidate(loginAuthValidation),
  AuthController.editAppointment
);
apiRoutes.delete(
  apiRoutesList.delete,
  // payloadValidate(loginAuthValidation),
  AuthController.deleteAppointment
);

export default apiRoutes;
