import React, { useState } from "react";
import { Label } from "../ui/label";
import Navbar from "../shared/Navbar";
import { Button } from "../ui/button";
import { Loader2 } from "lucide-react";
import axios, { all } from "axios";
import { JOB_API_END_POINT } from "@/utils/apis";
import { toast } from "sonner";
import { useSelector } from "react-redux";
import Companies from "./Companies";
// Button
// Loader2
// Label
// Navbar
const Admin_Job_post = () => {
  const {allcompanies}=useSelector(store=>store.company)
  let loading=false;
  const [input, setinput] = useState({
    jobtitle:"",
    descryption:"",
    requirements:"",
    salary:"",
    location:"",
    jobtype:"",
    experience:"",
    position:"",
    companyid:""
  })

  const companyHandler = (e) => {
    const selectedCompanyName = e.target.value;
    const selectedCompany = allcompanies.find(company => company.name.toLowerCase() === selectedCompanyName);
    if (selectedCompany) {
      setinput({ ...input, companyid: selectedCompany._id });
    }
  };
  
   
    
    const submithandler= async(e)=>{
        e.preventDefault()
try{
    
    const res= await axios.post(`${JOB_API_END_POINT}/jobpost`,input,{
        headers:{"Content-Type":"application/json"},
        withCredentials:true
    })


    if(res.data.success){
        toast.success(res.data.message)
    }
    
}catch(error){
    toast.error(error.response.data.message)
}

    }

  return (
    <div>
        <Navbar></Navbar>
        <div className="flex flex-col items-center justify-center gap-2">
      <h1 className="text-4xl font-bold text-center">POST NEW JOB</h1>
      <div className="w-[34%] border p-7">
        <form action="" onSubmit={submithandler}>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col ">
              <Label className="text-[18px]">Title</Label>
              <input className="mt-[1px] border-2 h-11 p-1" type="text" name="jobtitle" value={input.jobtitle}  onChange={(e)=>{setinput({...input,jobtitle:e.target.value})}}/>
            </div>
            <div  className="flex flex-col ">
              <Label className="text-[18px]">Desciption</Label>
              <input className="mt-[1px] border-2 h-11 p-1" type="text"  value={input.descryption}  onChange={(e)=>{setinput({...input,descryption:e.target.value})}}/>
            </div>
            <div  className="flex flex-col ">
              <Label className="text-[18px]">Requirement</Label>
              <input className="mt-[1px] border-2 h-11 p-1" type="text"  value={input.requirements}  onChange={(e)=>{setinput({...input,requirements:e.target.value})}}/>
            </div>
            <div  className="flex flex-col ">
              <Label className="text-[18px]">Salary</Label>
              <input className="mt-[1px] border-2 h-11 p-1" type="text"  value={input.salary}  onChange={(e)=>{setinput({...input,salary:e.target.value})}}/>
            </div>
            <div  className="flex flex-col ">
              <Label className="text-[18px]">Location</Label>
              <input className="mt-[1px] border-2 h-11 p-1 " type="text" value={input.location}  onChange={(e)=>{setinput({...input,location:e.target.value})}}/>
            </div>
            <div  className="flex flex-col ">
              <Label className="text-[18px]">Job Type</Label>
              <input  className="mt-[1px] border-2 h-11 p-1" type="text" value={input.jobtype}  onChange={(e)=>{setinput({...input,jobtype:e.target.value})}}/>
            </div>
            <div  className="flex flex-col ">
              <Label className="text-[18px]">Experience Level</Label>
              <input className="mt-[1px] border-2 h-11 p-1" type="text" value={input.experience}  onChange={(e)=>{setinput({...input,experience:e.target.value})}}/>
            </div>
            <div  className="flex flex-col " >
              <Label className="text-[18px]">No of Position</Label>
              <input className="mt-[1px] border-2 h-11 p-1" type="text" value={input.position}  onChange={(e)=>{setinput({...input,position:e.target.value})}}/>
            </div>
            {allcompanies.length>=0 && (
                
                <div className="flex flex-col gap-1">
                <select className="capitalize border-2 h-11" name="select" id="" value={input.companyid}  onChange={companyHandler} >
                <option value="" disabled selected>Select a fruit</option> 
                  {
                    allcompanies.map((company)=>{
                        
                     return   <option value={company?.name?.toLowerCase()}>{company.name}</option>
                    }
                        
                    )
                  }
                  
                </select>
            </div>
            )
            }
          </div>
        <div className="mt-2">  {loading ? (
              <Button className="items-center justify-center w-full my-4 text-center">
                <Loader2 className="mr-4 h-[5%]  w-[5%] animate-spin text-center items-center justify-center" />{" "}
                Please wait{" "}
              </Button>
            ) : (
              <button className="w-[100%] bg-black text-white" type="submit">
                Signup
              </button>
            )}</div>
        </form>
      </div>
      </div>
    </div>
  );
};

export default Admin_Job_post;
