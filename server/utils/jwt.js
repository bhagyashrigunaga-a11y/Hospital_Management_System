import jwt from "jsonwebtoken";
import ApiError from "../utils/apiError.js";

console.log("JWT_SECRET =", process.env.JWT_SECRET);

const jwtSecret = process.env.JWT_SECRET || "mysecretkey";
const jwtExpiresIn = process.env.JWT_EXPIRES_IN || "1d";



export function signToken(payload) {
  return jwt.sign(payload, jwtSecret, { expiresIn: jwtExpiresIn });
}

export function verifyToken(token) {
  try {
    return jwt.verify(token, jwtSecret);
  } catch (err) {
    throw new ApiError(401, 'Invalid or expired token');
  }
}
