import React, { useEffect } from "react";
import { Badge } from "../ui/badge";
import axios from "axios";
import { APPLICATION_API_END_POINT } from "@/utils/apis";
import { useDispatch, useSelector } from "react-redux";
import { setallappliedjob } from "@/redux/authslice";
// Badge
// setallappliedjob


const Applied_job_table = () => {
  let All_applied_jobs=[1,2,3]
  const {allappliedjob}=useSelector(store=>store.auth)
const dispatch =useDispatch()
useEffect(() => {
 
  
  const fetch=async()=>{
    try{
      const rej=await axios.get(`${APPLICATION_API_END_POINT}/getappliedjobs`,{withCredentials:true})
      if(rej.data.success){
        dispatch(setallappliedjob(rej.data.application))
      }
    }catch(error){
      console.log(error)
    }
  }
  fetch()
}, [])
   
  return (
    <div class=" mb-5">
      <table class="min-w-full bg-white  border-gray-300 border-2">
        <thead>
          <tr class="bg-gray-200 text-gray-700">
            <th class="py-2 px-4 border-b  border-r">Date</th>
            <th class="py-2 px-4 border-b border-r">Job Role</th>
            <th class="py-2 px-4 border-b border-r">Company</th>
            <th class="py-2 px-4 border-b border-r ">Status</th>
          </tr>
        </thead>
        <tbody>
            {
                allappliedjob<=0? <span>You have not applied any job</span>:allappliedjob.map((item,index)=>(

          <tr class="hover:bg-gray-100 text-center ">
            <td class="py-2 px-4 border-b border-l border-2">{item?.createdAt.split("T")[0]}</td>
            <td class="py-2 px-4 border-b border-r border-2"> {item?.job?.jobtitle}</td>
            <td class="py-2 px-4 border-b border-r border-2">{item?.job?.company.name}</td>
            <td class="py-2 px-4 border-b  border-r border-2"><Badge variant="outline " className={"bg-black text-white"}>{item?.status}</Badge></td>
          </tr>
                ))
            }
        </tbody>
      </table>
    </div>
  );
};

export default Applied_job_table;
