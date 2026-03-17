import express from "express"
import {registercompany ,companyget,companybyid,updatecompany } from "../controllers/company.controller.js"
import isauthenticated from "../middleware/isauthenticated.js"
import { singleUpload } from "../middleware/multer.js"
// singleUpload
const router =express.Router()


router.route("/registercompany").post(isauthenticated,registercompany)
router.route("/companyget").get(isauthenticated,companyget)
router.route("/companybyid/:id").get(isauthenticated,companybyid)
router.route("/updatecompany/:id").put(isauthenticated,singleUpload,updatecompany)
export default router