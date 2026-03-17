import React, { useState } from "react";
import Navbar from "../shared/Navbar";
import { Label } from "../ui/label";
import { Button } from "../ui/button";
import axios from "axios";
import { COMPANY_API_END_POINT } from "@/utils/apis";
import { toast } from "sonner";
import { Navigate, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setsinglecompany } from "@/redux/Company_slice";
// setsinglecompany
// Getalljob
// Label/
const Company_create = () => {
  const dispatch = useDispatch();

  const [companyname, setcompanyname] = useState("");
  const Navigate = useNavigate();
  const createcompany = async () => {
    try {
      const res = await axios.post(
        `${COMPANY_API_END_POINT}/registercompany`,
        { companyname },
        {
          headers: { "Content-Type": "application/json" },
          withCredentials: true,
        }
      );

      if (res.data.success) {
        
        toast.success(res.data.message);
        dispatch(setsinglecompany(res.data.company));

        const companyid = res?.data?.company?._id;
        Navigate(`/Admin/company/${companyid}`);
      }
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };
  return (
    <div>
      <Navbar />
      <div className="w-full mt-20 ml-72 ">
        <div className="">
          <h1 className="text-[27px] font-bold">Your Company Name </h1>
          <p>
            What whould you like to give you company name? you can change this
            later.
          </p>
        </div>
        <div className="flex flex-col mt-5">
          <Label className="text-[19px]">Comapny Name</Label>
          <input
            className="border-2 h-10 p-1 rounded-[5px] w-[60%]"
            type="text"
            name="companyname"
            id="companyname"
            placeholder="MircoSoft , Ptcl , etc"
            value={companyname}
            onChange={(e) => setcompanyname(e.target.value)}
          />
        </div>
        <div className="flex gap-2 mt-4">
          <Button variant="ghoof" className="bg-white  border-2 rounded-[5px]">
            Cancel
          </Button>
          <Button
            variant="ghoof"
            className="bg-black text-white  border-2 rounded-[5px]"
            onClick={createcompany}
          >
            Continue
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Company_create;
