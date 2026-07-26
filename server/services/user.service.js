import User from "../models/user.model.js";
import ApiError from "../utils/apiError.js";

export async function getProfile(userId) {
  const user = await User.findById(userId);

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  return user;
}

export async function updateProfile(userId, data) {
  const user = await User.findByIdAndUpdate(
    userId,
    {
      name: data.name,
      email: data.email,
    },
    {
      new: true,
      runValidators: true,
    }
  );

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  return user;
}