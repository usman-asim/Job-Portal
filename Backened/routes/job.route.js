import express from "express"
import {jobpost,getalljobs,getjobbyid,getAdminJobs} from "../controllers/job.controller.js"
import isauthenticated from "../middleware/isauthenticated.js"
const router =express.Router()


router.route("/jobpost").post(isauthenticated,jobpost)
router.route("/getalljobs").get(getalljobs)
router.route("/getjobbyid/:id").get(isauthenticated,getjobbyid)
router.route("/getAdminJobs").get(isauthenticated,getAdminJobs)
export default router