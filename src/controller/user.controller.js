import { User } from "../model/user.model.js";
import { ApiError } from "../utils/api-error.js";
import { ApiResponse } from "../utils/api-response.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const createUser = asyncHandler(async (req, res, next) => {
   const { userName, password, email } = req.body;

   // checking if all the fields are present
   if ([userName, password, email].some(e => !e)) {
      throw new ApiError(400, "Please fill out all the fields..");
   };

   // checking if user already exists
   const existedUser = await User.findOne({ email });
   if (existedUser) throw new ApiError(402, "User alreadys exists, try logging in..");

   const user = await User.create({
      userName,
      email,
      password
   })

   if (!user) throw new ApiError(500, "User creation failed..");

   return res.status(200)
      .json(new ApiResponse(200, {}, "User created successfully"))

});

const generateAccessAndRefreshToken = async (userId) => {
   const user = await User.findById(userId);
   const accessToken = await user.generateAccessToken();
   const refreshToken = await user.generateRefreshToken();
   if (!refreshToken || !accessToken) throw new ApiError(500, "Token generation error");
   user.refreshToken = refreshToken;
   user.save({ validateBeforeSave: false });
   return { accessToken, refreshToken };
}

export const loginUser = asyncHandler(async (req, res) => {
   const { email, password } = req.body;

   // checking if all the fields are present
   if ([password, email].some(e => !e)) {
      throw new ApiError(400, "Please fill out all the fields..");
   };

   // if user DNE
   const user = await User.findOne({ email });
   if (!user) throw new ApiError(402, "User does not exist..");

   // checking password
   const isPasswordCorrect = await user.isPasswordCorrect(password);
   if (!isPasswordCorrect) throw new ApiError(403, "Incorrect Password");

   const { accessToken, refreshToken } = await generateAccessAndRefreshToken(user._id);
   const cookieOptions = {
      httpOnly: true,
      secure: true
   }
   return res.status(200)
      .cookie("accessToken", accessToken, cookieOptions)
      .cookie("refreshToken", refreshToken, cookieOptions)
      .json(new ApiResponse(200, {}, "User Logged in"));
});

export const logoutUser = asyncHandler(async (req, res) => {
   const userId = req?.user._id;
   const user = await User.findByIdAndUpdate(
      userId,
      { refreshToken: "" },
      { new: true }
   );

   const cookieOptions = {
      httpOnly: true,
      secure: true
   }

   return res.status(200)
      .clearCookie("accessToken", cookieOptions)
      .clearCookie("refreshToken", cookieOptions)
      .json(new ApiResponse(200, {}, "User logged out successfully"));

})


