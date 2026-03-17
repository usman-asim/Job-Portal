import React, { useEffect, useState } from "react";
import Navbar from "./shared/Navbar";
import Filtercard from "./Filtercard";
import JobinJob from "./JobinJob";
import { useDispatch, useSelector } from "react-redux";
import { setalljobs } from "@/redux/jobslice";
import axios from "axios";
import { JOB_API_END_POINT } from "@/utils/apis";
import { Button } from "./ui/button";
import Getalljob from "./hooks/Use_Get_all_job";


const Job = () => {
  Getalljob();

  const {alljobs}=useSelector(store=>store.job)
  const {searchqueryjobs}=useSelector(store=>store.job)
const [filterjob, setfilterjob] = useState(alljobs)

useEffect(() => {
  if(searchqueryjobs){
 const filteredjob=alljobs.length>=0 && alljobs.filter((job)=>{
  const salaryQuery = parseInt(searchqueryjobs);
  const isSalaryQueryValid = !isNaN(salaryQuery); // Check if it's a valid number

  return job.jobtitle.toLowerCase().includes(searchqueryjobs.toLowerCase())||
  job.jobtype.toLowerCase().includes(searchqueryjobs.toLowerCase())||
  job.location.toLowerCase().includes(searchqueryjobs.toLowerCase())||
 ( isSalaryQueryValid && job.salary==salaryQuery)||
  job.descryption.toLowerCase().includes(searchqueryjobs.toLowerCase())
 })
 setfilterjob(filteredjob)
}
else{
  setfilterjob(alljobs)
}
}, [alljobs,searchqueryjobs])

  return (
    <div>
      <Navbar />
      <hr />
      <div className="flex w-full ">
        <div className="w-[20%] p-6">
          <Filtercard></Filtercard>
        </div>
        <div className="flex-1 p-6 overflow-y-auto">
          
          {
            filterjob.length<=0 ? <span className="capitalize text-2xl font-bold">job not found aginst <span className="text-[#F83002]">"{searchqueryjobs}"</span></span>:(
         <div className="grid grid-cols-3 gap-5">
          { 
            filterjob.map((job, index) => (
              <JobinJob key={job.id} job={job} />
            ))}
         </div>
            )
            
          }
        </div>
      </div>
    </div>
  );
};

export default Job;
