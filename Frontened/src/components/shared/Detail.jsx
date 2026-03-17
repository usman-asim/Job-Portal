import React, { useEffect, useState } from "react";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { setgetsinglejob } from "@/redux/jobslice";
import {
  APPLICATION_API_END_POINT,
  JOB_API_END_POINT,
  USER_API_END_POINT,
} from "@/utils/apis";
import { toast } from "sonner";
// USER_API_END_POINT
// JOB_API_END_POINT
const Detail = () => {
  const Navigate = useNavigate();
  const { user } = useSelector((store) => store.auth);
  const { getsinglejob } = useSelector((store) => store.job);
  const isApplied = getsinglejob?.applications?.some(
    (application) => application.applicant === user?._id
  ) || false;
  const [jobapply, setjobapply] = useState(isApplied)
  const dispatch = useDispatch();
  const params = useParams();
  const job_id = params.id;
  const { alljobs } = useSelector((store) => store.job);

  const jobhandlerapply = async () => {
    try {
      const res = await axios.get(
        `${APPLICATION_API_END_POINT}/applyjob/${job_id}`,
        { withCredentials: true }
      );
      if (res.data.success) {
        setjobapply(true)
        toast.success(res.data.message);
        const updatesinglejob={...getsinglejob,applications:[...getsinglejob,applications,{applicant:user?._id}]}
        dispatch(setgetsinglejob(updatesinglejob));

      }
    } catch (error) {
      // setjobapply(false)

      toast.error(error.response.data.message);
    }
  };

  useEffect(() => {
    const getsinglejob = async () => {
      try {
        const jobres = await axios.get(
          `${JOB_API_END_POINT}/getjobbyid/${job_id}`,
          { withCredentials: true }
        );
        if (jobres.data.success) {
          dispatch(setgetsinglejob(jobres.data.job));
          
          setjobapply(jobres.data.job.applications.some(
            (application) => application.applicant === user?._id
          ) )
          
        }
      } catch (error) {
        toast.error(error.response.data.message);
        Navigate("/Signup");
      }
    };
    getsinglejob();
  }, [dispatch,job_id,user?._id ]);
  const applicationsLength = getsinglejob?.applications?.length || 0;
  return (
    <div className="p-[70px]">
      <div className="flex justify-between ">
        <div>
          <h1 className="text-3xl font-bold capitalize">
            {getsinglejob?.jobtitle}
          </h1>
          <div className="flex gap-2 mt-3">
            <Badge variant="outline" className={"text-blue-800"}>
              {" "}
              {getsinglejob?.position} Position
            </Badge>
            <Badge variant="outline" className={"text-red-600 capitalize"}>
              {getsinglejob?.jobtype}
            </Badge>
            <Badge variant="outline" className={"text-[#663ABB]"}>
              {getsinglejob?.salary}LPA
            </Badge>
          </div>
        </div>
        
        <Button
            onClick={jobapply ? null : jobhandlerapply}
            disabled={jobapply}
          variant="outline"
          className="rounded-[20px] bg-black text-white mt-1"
        >
          {" "}
          {jobapply ? "Applied" : "Apply Now"}
        </Button>
      </div>
      <div>
        <h1 className="mt-5 text-2xl font-bold ">Job Description</h1>
        <hr className="display-none bg-gray-600 h-0.5 mt-2 " />
        <div className="mt-1 detailpage_css">
          <h1>
            Role: <span>{getsinglejob?.jobtitle}</span>
          </h1>
          <h1>
            Location: <span>{getsinglejob?.location}</span>{" "}
          </h1>
          <h1>
            Description: <span> {getsinglejob?.descryption}</span>{" "}
          </h1>
          <h1>
            Experience: <span> {getsinglejob?.experiencelevel}</span>{" "}
          </h1>
          <h1>
            Salary: <span> {getsinglejob?.salary}</span>{" "}
          </h1>
          <h1>
            Total Applicants: <span> {applicationsLength}</span>{" "}
          </h1>
          <h1>
            Posted Date: <span>{getsinglejob?.createdAt.split("T")[0]}</span>
          </h1>
        </div>
      </div>
    </div>
  );
};

export default Detail;
