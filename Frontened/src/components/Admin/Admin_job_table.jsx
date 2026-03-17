import { Avatar, AvatarImage } from "@radix-ui/react-avatar";
import React, { useEffect, useState } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Edit2, Eye, MoreHorizontal } from "lucide-react";
import { useSelector } from "react-redux";
import { Navigate, useNavigate } from "react-router-dom";
import Get_Allcompany from "../hooks/Use_Get_all_companies";
// import Get_Allcompany from "../hooks/Use_Get_all_companies";
// Get_Allcompany
const Admin_job_table = () => {
  const navigate = useNavigate();
  const { user } = useSelector((store) => store.auth);
  const { alladminjobs } = useSelector((store) => store.job);
  const { filteradminjob } = useSelector((store) => store.job);
  const [filterjobb, setfilterjobb] = useState(alladminjobs);
  useEffect(() => {
    const filteredadminjob =
      alladminjobs.length >= 0 &&
      alladminjobs.filter((job) => {
        if (!filteradminjob) {
          return true;
        }
        return job?.jobtitle
          ?.toLowerCase()
          .includes(filteradminjob.toLowerCase());
      });
    setfilterjobb(filteredadminjob, alladminjobs);
  }, [filteradminjob]);

  return (
    <div className="flex justify-center w-full mt-6">
      <table className="border-2 w-[70%]">
        <thead className="">
          <tr className="text-gray-700 bg-gray-200 border-b-2">
            <th>Company Name</th>
            <th>Job Title</th>
            <th>Job Created Date</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filterjobb?.map((ar, index) => (
            <tr className="text-center border-b-2 ">
              <td className="flex justify-center px-1 py-1 border-r-2">
                {ar?.company?.name}
              </td>
              <td className="px-1 py-1 border-r-2 " key={alladminjobs._id}>
                {" "}
                {ar?.jobtitle}
              </td>
              <td className="px-1 py-1 border-r-2 " key={alladminjobs._id}>
                {" "}
                {ar?.createdAt.split("T")[0]}
              </td>
              <td className="px-1 py-1 ">
                {" "}
                <Popover>
                  <PopoverTrigger>
                    <MoreHorizontal />
                  </PopoverTrigger>
                  <PopoverContent className="w-32 bg-white">
                    <div
                      onClick={() => navigate(`/Admin/company/${ar._id}`)}
                      className="flex items-center gap-2 cursor-pointer w-fit"
                    >
                      <Edit2 className="w-4" />
                      <span>Edit</span>
                    </div>
                    <div
                      onClick={() =>
                        navigate(`/admin/jobs/${ar._id}/applicants  `)
                      }
                      className="flex items-center gap-2 mt-2 cursor-pointer w-fit"
                    >
                      <Eye className="w-4" />
                      <span>Applicants</span>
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

export default Admin_job_table;
