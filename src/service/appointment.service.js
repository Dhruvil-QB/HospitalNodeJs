import mongoose from "mongoose";
import Appointment from "../models/appointment.model.js";

export const createAppointment = async (data) => {
  try {
    const { patientName, doctorName, appointmentDate, problem } = data;

    if (!patientName || !doctorName || !appointmentDate) {
      return {
        success: false,
        statusCode: 400,
        message: "patientName, doctorName and appointmentDate are required",
      };
    }
    const startOfDay = new Date(appointmentDate);
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date(appointmentDate);
    endOfDay.setHours(23, 59, 59, 999);

    const count = await Appointment.countDocuments({
      appointmentDate: {
        $gte: startOfDay,
        $lte: endOfDay,
      },
    });

    /* 🔹 STEP 3: Generate token */
    const tokenNumber = count + 1;

    const existingAppointment = await Appointment.findOne({
      patientName,
      appointmentDate,
    });

    if (existingAppointment) {
      return {
        success: false,
        statusCode: 409,
        message: "Appointment already exists for this patient on this date",
      };
    }

    const appointment = await Appointment.create({
      patientName,
      doctorName,
      appointmentDate,
      problem,
      tokenNumber,
    });

    return {
      success: true,
      statusCode: 201,
      message: "Appointment created successfully",
      data: appointment,
    };
  } catch (error) {
    console.error("Create Appointment Error:", error);

    throw {
      success: false,
      statusCode: 500,
      message: "Failed to create appointment",
      details: error.message,
    };
  }
};

export const editAppointment = async (id, data) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return {
        success: false,
        statusCode: 400,
        message: "Invalid appointment ID",
      };
    }
    const updatedAppointment = await Appointment.findByIdAndUpdate(id, data, {
      new: true,
    });

    if (!updatedAppointment) {
      return {
        success: false,
        statusCode: 404,
        message: "Appointment not found",
      };
    }

    return {
      success: true,
      statusCode: 200,
      message: "Appointment updated successfully",
      data: updatedAppointment,
    };
  } catch (error) {
    console.error("Create Appointment Error:", error);

    throw {
      success: false,
      statusCode: 500,
      message: "Failed to create appointment",
      details: error.message,
    };
  }
};
export const deleteAppointment = async (id, data) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return {
        success: false,
        statusCode: 400,
        message: "Invalid appointment ID",
      };
    }
    const appointment = await Appointment.findById(id);
    if (!appointment) {
      return {
        success: false,
        statusCode: 404,
        message: "Appointment not found",
      };
    }
    await Appointment.findByIdAndDelete(id);

    return {
      success: true,
      statusCode: 200,
      message: "Appointment deleted successfully",
    };
  } catch (error) {
    console.error("Create Appointment Error:", error);

    throw {
      success: false,
      statusCode: 500,
      message: "Failed to create appointment",
      details: error.message,
    };
  }
};
