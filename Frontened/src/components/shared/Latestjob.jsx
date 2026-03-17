import React, { useEffect, useState } from "react";
import Jobcard from "./Jobcard";
import { useSelector } from "react-redux";
import { underscore } from "persist/lib/inflection";
// Jobcard
const Latestjob = () => {
  const { alljobs } = useSelector((store) => store.job);
  const { searchqueryjobs } = useSelector((store) => store.job);
  const [filterjob, setfilterjob] = useState(alljobs)
 
useEffect(() => {
 const filteredjobs=alljobs?.length>=0 && alljobs.filter((job)=>{
if(!searchqueryjobs){
  return true
}
   return job.jobtitle?.toLowerCase().includes(searchqueryjobs.toLowerCase())
 })

 setfilterjob(filteredjobs)
}, [searchqueryjobs,alljobs])


  return (
    <div className="mx-[63px] mb-4 ">
      <h1 className="mt-8 text-4xl font-bold">
        {" "}
        <span className="text-[#663ABB]">Latest & Top</span> Job Openings
      </h1>
      <div className="grid grid-cols-3 gap-5 mt-10">
        {filterjob.length <= 0 ? (
          <span>job not found</span>
        ) : (
          filterjob.map((job, index) => (
            <Jobcard key={job._id} job={job}></Jobcard>
          ))
        )}
      </div>
    </div>
  );
};

export default Latestjob;
