import User from "../models/schema.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import cloudinary from "../cloudinary.js";
import Getdata_uri from "../Datauri.js";
// Getdata_uri
export const register = async (req, res) => {
  try {
    const { fullname, email, phoneNumber, password, role,  } = req.body;
    if (!fullname || !email || !phoneNumber || !password || !role ) {
      return res.status(400).json({
        message: "something is missing",
        success: false,
      });
    }
    const file=req.file;
    if(!file){
      return res.status(400).json({
        message: "file required.",
        success: false,
    });
    }
    const fileurl=Getdata_uri(file)
    
    if (!fileurl || !fileurl.content) {
      return res.status(400).json({
          message: "Failed to convert file to data URL.",
          success: false,
      });
  }
  
    const cloudRespons=await cloudinary.uploader.upload(fileurl.content)
    const user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({
        message: "User already exist with this email.",
        success: false,
      });
    }
    const hashedpassword = await bcrypt.hash(password, 10);
    await User.create({
      fullname,
      email,
      phoneNumber,
      password: hashedpassword,
      role,
      profile:{
      profilePhoto:cloudRespons.secure_url
      }
    });
    
    return res.status(201).json({
      message: "Account created successfully",
      success: true,
    });
  } catch (error) {
    console.log(error);
  }
};

//user login

export const login = async (req, res) => {
  try {
    const { email, password, role } = req.body;
    if (!email || !password || !role) {
      res.status(400).json({
        message: "something is missing",
        success: false,
      });
    }
    let user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({
        message: "incorrect password aor email",
        success: false,
      });
    }
    const ismatchedpassword = await bcrypt.compare(password, user.password);
    if (!ismatchedpassword) {
      return res.status(400).json({
        message: "incorrect password",
        success: false,
      });
    }
    //check roel is corerct or not
    if (role != user.role) {
      return res.status(400).json({
        message: "account does not exist on your current role",
        success: false,
      });
    }

    const tokendata = {
      userid: user._id,
    };
    const token = await jwt.sign(tokendata, process.env.SECRET_KEY, {
      expiresIn: "1d",
    });
    user = {
      _id: user._id,
      fullname: user.fullname,
      email: user.email,
      phoneNumber: user.phoneNumber,
      role: user.role,
      profile: user.profile,
    };
    return res
      .status(200)
      .cookie("token", token, {
        maxAge: 1 * 24 * 60 * 60 * 1000,
        httpOnly:true,
        sameSite:"strict",
      }) 
      .json({
        message: `welcome back ${user.fullname}`,
        user,
        success: true,
      });
  } catch (error) {
    console.log(error);
  }
};

//logout
export const logout = async (req, res) => {
  try {
    return res.status(200).cookie("token", "", { maxAge: 0 }).json({
      message: "logout successfully",
      success: true,
    });
  } catch (error) {
    console.log(error);
  }
};

//update profile
export const updateprofile = async (req, res) => {
  try {
    const { fullname, email, phoneNumber, bio, skills } = req.body;
    
    let skillsarray;
    if (skills) {
      skillsarray = skills.split(",");
    }
    const userid = req.id;
    const file = req.file;

    const dataurl=Getdata_uri(file)
    const cloudResponse=await cloudinary.uploader.upload(dataurl.content);

    let user = await User.findById(userid);
    if (!user) {
      return res.status(400).json({
        message: "user not founding",
        success: false,
      });
    }
    //updating data
    if (fullname) user.fullname = fullname;

    if (email) user.email = email;
    if (phoneNumber) user.phoneNumber = phoneNumber;
    if (bio) user.profile.bio = bio;
    if (skills) user.profile.skills = skillsarray;
    if(cloudResponse){
      user.profile.resume = cloudResponse.secure_url // save the cloudinary url
      user.profile.resumeOriginalName = file.originalname // Save the original file name
    }
    await user.save();
    user = {
      _id: user._id,
      fullname: user.fullname,
      email: user.email,
      phoneNumber: user.phoneNumber,
      role: user.role,
      profile: user.profile,
    };

    return res.status(200).json({
      message: "profile updated successfully",
      success: true,
      user
    });
    //resume comes later
  } catch (error) {
    console.log(error);
  }
};
