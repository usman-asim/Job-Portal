import express from "express"
import { login, logout, register, updateprofile } from "../controllers/user.controller.js"
import isauthenticated from "../middleware/isauthenticated.js"
import { singleUpload } from "../middleware/multer.js"
const router =express.Router()


router.route("/register").post(singleUpload,register)
router.route("/login").post(login)
router.route("/updateprofile").post(isauthenticated,singleUpload,updateprofile)
router.route("/logout").get(logout)
export default router