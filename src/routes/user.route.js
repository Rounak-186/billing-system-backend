import Router from "express"
import { createUser, loginUser, logoutUser } from "../controller/user.controller.js";
import { verifyAuth } from "../middleWare/verifyAuth.middleware.js";
import { verifyRole } from "../middleware/verifyRole.middleware.js";

const router = Router();

router.route("/create").post(createUser);
router.route("/login").post(loginUser);
router.route("/logout").get(verifyAuth, logoutUser);
router.route("/admin").get(verifyAuth, (req,res,next)=>verifyRole(["admin"]),createUser);


export default router;