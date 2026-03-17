import cloudinary from "../cloudinary.js";
import Getdata_uri from "../Datauri.js";
import Company from "../models/company.model.js";
// cloudinary
export const registercompany = async (req, res) => {
  try {
    const { companyname } = req.body;
    if (!companyname) {
      return res.status(400).json({
        message: "companyname is required ",
        success: false,
      });
    }
    let company = await Company.findOne({ name: companyname });
    if (company) {
      return res.status(401).json({
        message: "you cannot register  with this name already exists",
        success: false,
      });
    }
    company = await Company.create({
      name: companyname,
      userId: req.id,
    });
    return res.status(201).json({
      message: "company created successfuly",
      company,
      success: true,
    });
  } catch (error) {
    console.log(error);
  }
};

//companyget
export const companyget = async (req, res) => {
  try {
    const userid = req.id;
    const companies = await Company.find({ userId: userid});
    if (!companies) {
      return res.status(401).json({
        message: "company found",
        success: "false",
      });
    }
    if(companies.length==0) {
      return res.status(401).json({
        message: " no company found",
        success: "false",
      });
    }
    return res.status(200).json({
      companies,
      success: true,
    });
  } catch (error) {
    console.log(error);
  }
};

export const companybyid = async (req, res) => {
  try {
    const companyid = req.params.id;
    const company = await Company.findById({ _id: companyid });
    if (!company) {
      return res.status(400).json({
        message: "comapny not found",
        success: false,
      });
    }
    return res.status(200).json({
      company,
      success: true,
    });
  } catch (error) {
    console.log(error);
  }
};

export const updatecompany = async (req, res) => {
  try {
    const { name, description, website, location } = req.body;

    const file = req.file;
    
    const fileurl = Getdata_uri(file);
    console.log("Uploaded company update file:", file);
    const cloudRespons = await cloudinary.uploader.upload(fileurl.content);
    const logo = cloudRespons.secure_url;

    const updatedata = { name, description, website, location ,logo};
    const company = await Company.findByIdAndUpdate(req.params.id, updatedata, {
      new: true,
    });
    if (!company) {
      return res.status(404).json({
        message: "company not found",
        success: false,
      });
    }

    return res.status(200).json({
      message: "Company information updated.",
      success: true,
      company,
    });
  } catch (error) {
    console.error("Error updating company:", error); // Log the error for debugging
        return res.status(500).json({
            message: "An error occurred while updating the company.",
            success: false,
            error: error.message,
        });
  }
};
