import React, { useState } from "react";
import Navbar from "./Navbar";
import { Avatar, AvatarImage } from "../ui/avatar";
import { Contact, Mail, Pen } from "lucide-react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Label } from "../ui/label";
import Applied_job_table from "./Applied_job_table";
import Dialog_box from "./Dialog_box";
import { setuser } from "@/redux/authslice";
import { useSelector } from "react-redux";
// setuser
const skills = ["Html", "Css", "Javascript", "Reactjs"];
let isresume = true;
const Profile = () => {
  const { user } = useSelector((store) => store.auth);

  const [open, setOpen] = useState(false);
  return (
    <div className="w-full">
      <Navbar></Navbar>
      <h1 className="text-3xl font-bold text-center">PROFILE</h1>
      <div className="flex justify-center w-full ">
        <div className=" flex flex-col gap-4 p-5 ml-0   overflow-hidden w-[80%] mt-1 border-2  rounded-[10%]  mb-12 ">
          <div className="relative flex items-center gap-5">
            <div>
              <Avatar className="w-20 h-20">
                <AvatarImage src={user?.profile?.profilePhoto} />
              </Avatar>
            </div>
            <div className="text-1xl">
              <h1 className="font-bold uppercase text-1xl ">
                {user ? user.fullname : "NO USER"}
              </h1>
              <p className="text-[14px] text-black">{user?.profile?.bio}</p>
            </div>
            <Button
              onClick={() => {
                setOpen(true);
              }}
              className="rounded-[30%] border text-black hover:bg-black hover:text-white absolute right-0 "
            >
              <Pen />
            </Button>
          </div>
          <div className="flex flex-col gap-2 ml-24">
            <div className="flex gap-2 ">
              <Mail />
              <span>{user ? user.email : "NO USER"}</span>
            </div>

            <div className="flex gap-2">
              <Contact />
              <span>{user?.phoneNumber}</span>
            </div>
          </div>
          <div className="mt-1 ml-24 text-[19px] font-medium ">
            <h4>Skills</h4>
            {user?.profile?.skills.length !== 0 ? (
              user?.profile?.skills.map((item, idx) => (
                <Badge variant={"ghoof"} className={"mr-1 bg-black text-white"}>
                  {item}
                </Badge>
              ))
            ) : (
              <Badge className={"mr-1 bg-black text-white"}>
                {" "}
                No Added Skills
              </Badge>
            )}
          </div>
          <div className="ml-24">
            <Label className="text-[19px]">Resume</Label>
            <div className="">
              {isresume ? (
                <a
                  target="blank"
                  href={ user?.profile?.resume}
                  className="text-blue-700 hover:underline"
                >
                  {user?.profile?.resumeOriginalName}
                </a>
              ) : (
                "No Resume"
              )}
            </div>
          </div>

          <div>
            <Label className="font-medium text-1xl">Applied Jobs</Label>
            <Applied_job_table />
          </div>
        </div>
      </div>
      <Dialog_box open={open} setOpen={setOpen} />
    </div>
  );
};

export default Profile;
