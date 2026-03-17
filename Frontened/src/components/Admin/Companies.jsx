import React, { useEffect, useState } from "react";
import Navbar from "../shared/Navbar";
import {  useNavigate } from "react-router-dom";
import { Button } from "../ui/button";
import Company_card from "./Company_card";
import Company_create from "./Company_create";
import { useDispatch, useSelector } from "react-redux";
import Get_Allcompany from "../hooks/Use_Get_all_companies";
import { setfiltercompany } from "@/redux/Company_slice";
// setfiltercompany
const Companies = () => {
  Get_Allcompany()
  const [input, setinput] = useState("")
    const {allcompanies}=useSelector(store=>store.company)
  const navigate = useNavigate();
  const dispatch=useDispatch()
  useEffect(() => {
    dispatch(setfiltercompany(input))
  }, [input])
  
  const createcompany=()=>{
    navigate("/Admin/company/create")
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
            onClick={createcompany}
          >
            New Company
          </Button>
        </div>
        <Company_card ></Company_card>
      </div>
    </div>
  );
};

export default Companies;
