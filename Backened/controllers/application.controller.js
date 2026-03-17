import Application from "../models/application.js";
import Job from "../models/company.js";
// import job from "../models/company.js";
export const applyjob = async (req, res) => {
  try {
    const userid = req.id;
    const jobid = req.params.id;
    if (!jobid) {
      return res.status(400).json({
        message: "jobid is required",
        success: false ,
      });
    }
    const findapplybefore = await Application.findOne({
      job: jobid,
      applicant: userid,
    });
    if (findapplybefore) {
      return res.status(400).json({
        message: "can not apply second time for this job",
        success: false,
      });
    }
    const job = await Job.findById(jobid);
    if (!job) {
      return res.status(400).json({
        message: "job not found",
        success: "false",
      });
    }

    const newapplication = await Application.create({
      job: jobid,
      applicant: userid,
    });
    job.applications.push(newapplication._id);
    await job.save();

    return res.status(201).json({
      message: "Job applied successfully.",
      success: true,
    });
  } catch (error) {
    console.log(error);
  }
};

export const getappliedjobs = async (req, res) => {
  try {
    const userid = req.id;
    const application = await Application.find({ applicant: userid })
      .populate({path:'job',
        populate: {
          path: 'company', // Populate the company field in the job
           // Specify which fields to return from the company model
      }
      })
    
    if (!application) {
      return res.status(404).json({
        message: "No Applications",
        success: false,
      });
    }
    return res.status(200).json({
      application,
      success: true,
    });
  } catch (error) {
    console.log(error);
  }
};

export const getApplicants = async (req, res) => {
  try {
    const jobId = req.params.id;
    const job = await Job.findById(jobId).populate({
      path:'applications',
      populate: {
        path: 'applicant', // Populate the applicant field
    }
     
  });
    
    if (!job) {
      return res.status(404).json({
        message: "Job not found.",
        success: false,
      });
    }
    return res.status(200).json({
      job,
      success: true,
    });
  } catch (error) {
    console.log(error);
  }
};


export const updateStatus = async (req, res) => {
  try {
    const { status } = req.body;
    // const applicationId = req.params.id;
    if (!status) {
      return res.status(400).json({
        message: "status is required",
        success: false,
      });
    }
const update ={status}
    // find the application by applicantion id
    const application = await Application.findByIdAndUpdate(req.params.id,update,{new:true} );
    if (!application) {
      return res.status(404).json({
        message: "Application not found.",
        success: false,
      });
    }

    // update the status
    // application.status = status.toLowerCase();
    // await application.save();

    return res.status(200).json({
      message: "Status updated successfully.",
      success: true,
    });
  } catch (error) {
    console.log(error);
  }
};
