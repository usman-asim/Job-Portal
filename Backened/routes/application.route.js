import express from "express"
import {applyjob,getappliedjobs,getApplicants,updateStatus} from "../controllers/application.controller.js"
import isauthenticated from "../middleware/isauthenticated.js"
const router =express.Router()


router.route("/applyjob/:id").get(isauthenticated,applyjob)
router.route("/getappliedjobs").get(isauthenticated,getappliedjobs)
router.route("/:id/getApplicants").get(isauthenticated,getApplicants)
router.route("/updateStatus/:id/update").post(isauthenticated,updateStatus)
export default router