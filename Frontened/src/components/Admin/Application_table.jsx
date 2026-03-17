import React, { useState } from "react";
import { useSelector } from "react-redux";
import { Popover, PopoverTrigger } from "../ui/popover";
import { Edit2, Eye, MoreHorizontal } from "lucide-react";
import { PopoverContent } from "@radix-ui/react-popover";
import axios from "axios";
import { toast } from "sonner";
import { APPLICATION_API_END_POINT } from "@/utils/apis";
import { isAnyOf } from "@reduxjs/toolkit";

const Application_table = () => {
  const { allapplicants } = useSelector((store) => store.application);
  const jtatuj = ["Rejected", "Accepted"];

  const [statuus, setstatuus] = useState("")
  const statushandler = async (status, id) => {
    try {
      axios.defaults.withCredentials = true;
      const res = await axios.post(
        `${APPLICATION_API_END_POINT}/updateStatus/${id}/update`,
        { status }
      );
      if (res.data.success) {
        // setstatuus(status)
        toast.success(res.data.message);
      }
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };
  return (
    <div className="flex justify-center w-full mt-6">
      <table className="border-2 w-[70%]">
        <thead className="">
          <tr className="text-gray-700 bg-gray-200 border-b-2">
            <th>Full Name</th>
            <th> Email</th>
            <th>Contact</th>
            <th>Resume</th>
            <th>Date</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {allapplicants.applications?.map((ar, index) => (
            <tr className="text-center border-b-2 ">
              <td className="flex justify-center px-1 py-1 border-r-2">
                {ar?.applicant.fullname}
              </td>
              <td className="px-1 py-1 border-r-2 ">{ar?.applicant.email}</td>
              <td className="px-1 py-1 border-r-2 ">
                {ar?.applicant.phoneNumber}
              </td>
              <td className="px-1 py-1 border-r-2 ">
                <a target="_blank" href={ar?.applicant.profile.resume}>
                  {ar?.applicant.profile.resume ? (
                    <h1 className="text-blue-700">Resume</h1>
                  ) : (
                    "NA"
                  )}
                </a>
              </td>
              <td className="px-1 py-1 border-r-2 ">
                {ar?.applicant.createdAt.split("T")[0]}
              </td>
              <td className="px-1 py-1 ">
                <Popover>
                  <PopoverTrigger>
                   {ar?.status ? <div className="flex flex-row items-center gap-3">{ ar.status} <Edit2 className="w-4 h-4 text-blue-700 "/></div> : <MoreHorizontal />} 
                  </PopoverTrigger>
                  <PopoverContent className="text-white bg-black border h-15 w-28">
                    <div className="flex flex-col ">
                      {jtatuj.map((status, index) => {
                        return (
                          <div
                            onClick={() => statushandler(status, ar?._id)}
                            key={index}
                            className="border-b-2 cursor-pointer active:text-red-800"
                          
                          >
                            {status}
                          </div>
                        );
                      })}
                    </div>
                  </PopoverContent>
                </Popover>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Application_table;
