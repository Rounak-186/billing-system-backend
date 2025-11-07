import { ApiError } from "../utils/api-error";
import { asyncHandler } from "../utils/asyncHandler.js";
import jwt from JsonWebTokenError;
import { JsonWebTokenError } from "jsonwebtoken";
import { User } from "../model/user.model.js";

export const verifyRole = asyncHandler(async (req, res, next, accessList) => {
    const user = req.user;
    if (!accessList.includes(user.role)) throw new ApiError(401, "Unauthorized Request: your role does not allow you to make this request");
    next();
})