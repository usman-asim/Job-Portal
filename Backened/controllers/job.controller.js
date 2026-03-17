import Job from "../models/company.js";

export const jobpost = async (req, res) => {
  try {
    const {
      jobtitle,
      descryption,
      requirements,
      salary,
      location,
      jobtype,
      experience,
      position,
      companyid,
    } = req.body;
    const userid = req.id;
    if (
      !jobtitle ||
      !descryption ||
      !requirements ||
      !salary ||
      !location ||
      !jobtype ||
      !experience ||
      !position ||
      !companyid
    ) {
      return res.status(400).json({
        message: "something is missing in jobpost",
        success: false,
      });
    }
    const jobs = await Job.create({
      jobtitle,
      descryption,
      requirements,
      salary: Number(salary),
      location,
      jobtype,
      experiencelevel: experience,
      position,
      company: companyid,
      created_by: userid,
    });
    return res.status(200).json({
      message: "job posted successfully",
      jobs,
      success: true,
    });
  } catch (error) {
    console.log(error);
  }
};

export const getalljobs = async (req, res) => {
  try {
    const keyword = req.query.keyword || "";
    const query = {
      $or: [
        //i for lower and uppercase
        { jobtitle: { $regex: keyword, $options: "i" } },
        { descryption: { $regex: keyword, $options: "i" } },
      ],
    };
    const jobs = await Job.find(query).populate({
      path: "company"
  }).sort({ createdAt: -1 });

    if (!jobs) {
      return res.status(400).json({
        message: "not found jobs",
        success: false,
      });
    }
    return res.status(200).json({
      jobs,
      success: true,
    });
  } catch (error) {
    console.log(error);
    
  }
};
export const getjobbyid = async (req, res) => {
    try {
      const jobid = req.params.id; // Get the job ID from the request parameters
      const job = await Job.findById(jobid).populate({
        path:"applications"
    }); // Find the job by ID
  
      // Check if the job was found
      if (!job) {
        return res.status(404).json({ // Use 404 for not found
          message: "Job not found with the provided ID",
          success: false,
        });
      }
  
      // Return the found job
      return res.status(200).json({
        job,
        success: true,
      });
    } catch (error) {
      console.error(error); // Log the error for debugging
      return res.status(500).json({ // Return a 500 status for server errors
        message: "Internal server error",
        success: false,
      });
    }
  };

// admin kitne job create kra hai abhi tk
export const getAdminJobs = async (req, res) => {
  try {
    const adminId = req.id;
    const jobs = await Job.find({ created_by: adminId }).populate({
      path:"company"
  });; // Find the job by ID;

    if (!jobs) {
      return res.status(404).json({
        message: "Jobs not found.",
        success: false,
      });
    }
    return res.status(200).json({
      jobs,
      success: true,
    });
  } catch (error) {
    console.log(error);
  }
};
