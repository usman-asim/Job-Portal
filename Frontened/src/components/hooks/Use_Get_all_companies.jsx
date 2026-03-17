import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { COMPANY_API_END_POINT } from "@/utils/apis";
import axios from "axios";
import { setallcompanies } from "@/redux/Company_slice";

const Get_Allcompany = () => {
  const { allcompanies } = useSelector((store) => store.company);
  const dispatch = useDispatch();
 
  useEffect(() => {
    const Get_allcompany = async () => {
      try {
        const jobres = await axios.get(
          `${COMPANY_API_END_POINT}/companyget`,
          { withCredentials: true }
        );
        if(jobres.data.success) {
          dispatch(setallcompanies(jobres.data.companies));
        }
      }catch(error) {
        console.log("error in company get");
      }
    };
    Get_allcompany();
  }, []);
};

export default Get_Allcompany;
