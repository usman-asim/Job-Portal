import { Label } from "@radix-ui/react-label";
import { Radio } from "lucide-react";
// import { RadioGroup, RadioGroupItem } from "@radix-ui/react-radio-group";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
// setsearchqueryjobs
import React from "react";
import { setsearchqueryjobs } from "@/redux/jobslice";
import { useDispatch } from "react-redux";

const Filtercard = () => {
  const dispatch = useDispatch();
  const filter_data = [
    {
      filter_type: "Filter Jobs",
      array: [
        "Lahore",
        "Karachi",
        "Peshawar",
        "Khyber Pakhtun",
        "Quetta",
        "Islamabad",
      ],
    },
    {
      filter_type: "Industry",
      array: [
        "FullStack Developer",
        "Frontened Developer",
        "Backened Developer",
      ],
    },
    { filter_type: "Salary", array: ["0-40k", "40k-1lakh", "1lakh-5lakh"] },
  ];
  const jubmithandlerinfilter = (arr) => {
    dispatch(setsearchqueryjobs(arr));
  };
  return (
    <div>
      <h1 className="mt-5 text-2xl font-medium text-center">Filter Jobs</h1>

      <hr className="mt-7" />

      <RadioGroup className="mt-10 ">
        {filter_data.map((item, index) => (
          <div>
            <h1 className="font-medium text-[19px]">{item.filter_type}</h1>
            {item.array.sort().map((arr, idx) => {
              return (
                <div className="flex items-center gap-2">
                  <RadioGroupItem
                    value={arr}
                    onClick={() => {
                      jubmithandlerinfilter(arr);
                    }}
                  />
                  <Label>{arr}</Label>
                </div>
              );
            })}
          </div>
        ))}
      </RadioGroup>
    </div>
  );
};

export default Filtercard;
