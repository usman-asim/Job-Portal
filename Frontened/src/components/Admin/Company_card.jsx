import { Avatar, AvatarImage } from "@radix-ui/react-avatar";
import React, { useEffect, useState } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Edit2, MoreHorizontal } from "lucide-react";
import { useSelector } from "react-redux";
import { Navigate, useNavigate } from "react-router-dom";
import Get_Allcompany from "../hooks/Use_Get_all_companies";
// import Get_Allcompany from "../hooks/Use_Get_all_companies";
// Get_Allcompany
const Company_card = () => {
  const navigate = useNavigate();
  // Get_Allcompany()
  const { allcompanies } = useSelector((store) => store.company);
  const { filtercompany } = useSelector((store) => store.company);
  const [filtercompanyy, setfiltercompanyy] = useState(allcompanies);
  filtercompany;
  const { user } = useSelector((store) => store.auth);
  useEffect(() => {
    const filteredcompany =
      allcompanies.length >= 0 &&
      allcompanies.filter((company) => {
        if (!filtercompany) {
          return true;
        }
        return company?.name
          ?.toLowerCase()
          .includes(filtercompany.toLowerCase());
      });
    setfiltercompanyy(filteredcompany);
  }, [allcompanies, filtercompany]);

  return (
    <div className="flex justify-center w-full mt-6">
      <table className="border-2 w-[70%]">
        <thead className="">
          <tr className="text-gray-700 bg-gray-200 border-b-2">
            <th>Logo</th>
            <th>Company Name</th>
            <th>Date</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filtercompanyy?.map((ar, index) => (
            <tr className="text-center border-b-2 ">
              <td className="flex justify-center px-1 py-1 border-r-2">
                <img
                  className="object-cover w-12 h-12 rounded-full" // Set width and height
                  src={ar?.logo}
                  alt=""
                />
              </td>
              <td className="px-1 py-1 border-r-2 " key={allcompanies._id}>
                {" "}
                {ar?.name}
              </td>
              <td className="px-1 py-1 border-r-2 " key={allcompanies._id}>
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

export default Company_card;
