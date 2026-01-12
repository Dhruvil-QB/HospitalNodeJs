import {
  comparePassword,
  generateJwtToken,
  getHashedPassword,
} from "../common/authHelper.js";
import { constants } from "../common/constant.js";
// import  { getRecords } from "../common/baseRepository.js";
import User from "../models/user.model.js";

const authConstant = constants.Auth;
const userConstant = constants.User;

export const login = async (data) => {
  try {
    const { email, password } = data;

    // Check if the user exists in the database
    const user = await User.find({ email });
    // const user = await User.find((u) => u.email === email);

    // if (user[0].isVerified === false) {
    //   throw { statusCode: 403, message: authConstant.USER_NOT_VERIFIED };
    // }

    if (!user) {
      throw { statusCode: 404, message: userConstant.USER_NOT_EXISTS };
    }

    // Checking if the provided password matches the hashed password stored in the database

    const isValidPassword = await comparePassword(password, user[0].password);

    // If the password is incorrect, throw a 401 error
    if (!isValidPassword) {
      throw { statusCode: 401, message: authConstant.INCORRECT_PASSWORD };
    }

    // Generate a JWT token for the user on successful login
    const token = await generateJwtToken(user[0]);

    // Return the token and user details (role and name)
    return {
      token,
      role: user[0].role,
      name: user[0].name,
    };
  } catch (error) {
    // Catch any errors, set appropriate status code and message, and return them
    throw {
      statusCode: error.statusCode || 500,
      message: error.message || authConstant.USER_NOT_LOGGED_IN,
      details: error.details || null,
    };
  }
};

export const createUser = async (data) => {
  try {
    // 1️⃣ Validate input
    const { email, password } = data;

    if (!email || !password) {
      return {
        statusCode: 400,
        message: "Email and password are required",
      };
    }

    // 2️⃣ Check if user already exists
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return {
        statusCode: 400,
        message: "User already exists!",
      };
    }

    // 3️⃣ Hash password
    const hashedPassword = await getHashedPassword(password);

    // 4️⃣ Create user
    const newUser = await User.create({
      email,
      password: hashedPassword,
    });

    // 5️⃣ Success response
    return {
      statusCode: 200,
      message: "User added successfully!",
      details: {
        id: newUser._id,
        email: newUser.email,
      },
    };
  } catch (error) {
    console.error("Create User Error:", error);

    throw {
      statusCode: 500,
      message: authConstant.USER_CREATION_FAILED || "Something went wrong",
      details: error.message,
    };
  }
};
