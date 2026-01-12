import * as Appointment from "../service/appointment.service.js";
import { sendErrorResponse } from "../common/response.js";

export const createAppointment = async (req, res) => {
  try {
    const result = await Appointment.createAppointment(req.body);
    return res.status(result.statusCode || 201).json({
      success: true,
      statusCode: result.statusCode,
      message: result.message || "create SucessFully",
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

export const editAppointment = async (req, res) => {
  console.log("req?.query?.id", req?.query?.id);

  try {
    if (!req?.query?.id) {
      return res.status(400).json({
        success: false,
        message: "Appointment ID is required",
        statusCode: 400,
      });
    }

    const result = await Appointment.editAppointment(req?.query?.id, req.body);

    return res.status(result.statusCode || 201).json({
      success: true,
      statusCode: result.statusCode,
      message: result.message || "update SucessFully",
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
export const deleteAppointment = async (req, res) => {
  try {
    if (!req?.query?.id) {
      return res.status(400).json({
        success: false,
        message: "Appointment ID is required",
        statusCode: 400,
      });
    }

    const result = await Appointment.deleteAppointment(
      req?.query?.id,
      req.body
    );

    return res.status(result.statusCode || 201).json({
      success: true,
      statusCode: result.statusCode,
      message: result.message || "delete SucessFully",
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
