import jwt from "jsonwebtoken";
import { ApiError } from "../utils/api-error.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { User } from "../model/user.model.js";

export const verifyAuth = asyncHandler(async (req, res, next) => {
    const accessToken = req.cookies?.accessToken;
    if (!accessToken) throw new ApiError(401, "Unauthorized request");
    const decodedToken = await jwt.verify(accessToken, process.env.ACCESS_TOKEN_SECRET);
    if (!decodedToken) throw new ApiError(401, "Session expired, login again");
    const userId = decodedToken?._id;

    const user = await User.findById(userId);
    if(!user) throw new ApiError(401,"Invalid Token");
    req.user = user;
    next();
})