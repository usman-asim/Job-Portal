import React, { useEffect, useState } from "react";
import Navbar from "../shared/Navbar";
import {  useNavigate } from "react-router-dom";
import { Button } from "../ui/button";
import { useDispatch, useSelector } from "react-redux";
import Admin_job_table from "./Admin_job_table";
import Use_get_all_admin_job from "../hooks/Use_get_all_admin_job";
import { setfilteradminjob } from "@/redux/jobslice";
// setfilteradminjob
// Admin_job_table
// Use_get_all_admin_job
// const {alladminjobs}=useSelector(store=>store.job)
// const {allcompanies}=useSelector(store=>store.company)




const Admin_Jobs = () => {
  const [input, setinput] = useState("")
  Use_get_all_admin_job()
  // const [input, setinput] = useState("")
  const navigate = useNavigate();
  const dispatch=useDispatch()
 
  useEffect(() => {
   dispatch(setfilteradminjob(input))
  }, [input])
  
  
 

  const createjobb=()=>{
    navigate("/Admin/job/post")
    
  }
  return (
    <div>
      <Navbar ></Navbar>
      <div className="flex flex-col items-center w-full my-12">
        <div className="flex  w-[70%] items-center Company_card justify-between ">
          <input
            className="border-2  text-[17px] px-1 h-11 w-[24%]"
            placeholder="Find by name"
            onChange={(e)=>setinput(e.target.value)}
          />
          <Button
            variant="outline"
            className="text-white bg-black h-11"
            onClick={createjobb}
          >
            New Job
          </Button>
        </div>
        <Admin_job_table></Admin_job_table>
      </div>
    </div>
  );
};

export default Admin_Jobs;
