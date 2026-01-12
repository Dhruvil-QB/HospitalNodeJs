import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const generateJwtToken = async (user) => {
  try {
    return jwt.sign(
      {
        _id: user._id,
        email: user.email,
        // role: user.role,
      },
      process.env.JWT_SECRET_KEY,
      { expiresIn: "1d" }
    );
  } catch (error) {
    throw new Error(error);
  }
};
export const bcryptComparePassword = async (password, storedPassword) => {
  try {
    return await bcrypt.compare(password, storedPassword);
  } catch (error) {
    throw new Error(error);
  }
};

export const getHashedPassword = async (password) => {
  const salt = await bcrypt.genSalt(10);
  return await bcrypt.hash(password, salt);
};

export const comparePassword = async (password, hash) => {
  return await bcrypt.compare(password, hash);
};
