import React from "react";
import { Button } from "./ui/button";
import { Bookmark } from "lucide-react";
import { Avatar, AvatarImage } from "@radix-ui/react-avatar";
import { Badge } from "./ui/badge";
import Detail from "./shared/Detail";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
// import { Link } from "react-router-dom";
// Bookmark
// Detail
// Link

const JobinJob = ({ job }) => {
  const Navigate = useNavigate();

  //time calculate
  const timedifference=(Mongodbtime)=>{
    const createdAt=new Date(Mongodbtime)
    const currenttime=new Date();
    let timediff=currenttime-createdAt
    return Math.floor(timediff/(1000*24*60*60))
    
  }
  let jobid = "jhkl";
  return (
    <div className="gap-5 p-3 rounded-[15px] shadow-xl border-2 border-[lightgray] ">
      <div className="flex items-center justify-between">
        <p> {timedifference(job?.createdAt)===0?"Today":`${timedifference(job?.createdAt)} days ago` } </p>
        <Button className="border-[#aaaa] border-2 rounded-[50%]  " size="icon">
          <Bookmark></Bookmark>
        </Button>
      </div>
      <div className="flex items-center gap-3">
        <div>
          <button className="w-[50px] flex items-center justify-center p-[9px] border-[#aaaa] border-2 rounded-[6px]">
            <img
              src="https://github.com/shadcn.png"
              width={95}
              alt=""
              className="rounded-[50%]"
            />
          </button>
        </div>
        <div className="space-y-0 leading-tight">
          <h1 className="font-bold">{job?.company?.name}</h1>
          <p>{job?.location}</p>
        </div>
      </div>
      <div>
        <h1 className="mt-1 font-bold">{job?.jobtitle}</h1>
        <p className="leading-tight line-clamp">{job?.descryption}</p>
      </div>
      <div className="flex gap-3 mt-3">
        <Badge variant="outline" className={"text-blue-800"}>
          {job?.position} Positions
        </Badge>
        <Badge variant="ghost" className={"text-red-600"}>
          {job?.jobtype}
        </Badge>
        <Badge variant="ghost" className={"text-purple-800"}>
          {job?.salary} LPA
        </Badge>
      </div>
      <div className="flex gap-5 mt-4">
        <Button
          className="rounded-[10px] hover:bg-[#663ABB] hover:text-white"
          variant="outline"
          onClick={() => Navigate(`/detail/${job?._id}`)}
        >
          Details
        </Button>
        <Button
          className="rounded-[10px] bg-[#663ABB] text-white"
          variant="outline"
        >
          {" "}
          Save For Later
        </Button>
      </div>
    </div>
  );
};

export default JobinJob;
