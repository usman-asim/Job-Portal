import { setsinglecompany } from "@/redux/Company_slice";
import { COMPANY_API_END_POINT } from "@/utils/apis";
import axios from "axios";
import { useEffect } from "react";
 import { useDispatch }  from "react-redux";
//  setsinglecompany
const useGetCompanyById = (companyId) => {
    const dispatch = useDispatch();

    useEffect(() => {
        const getcompanybyId = async () => {
            try {
                const jobres = await axios.get(`${COMPANY_API_END_POINT}/companybyid/${companyId}`, { withCredentials: true });
                if (jobres.data.success) {
                    dispatch(setsinglecompany(jobres.data.company));
                }
            } catch(error) {
                console.log("error in company by id get", error);
            }
        };

       
            getcompanybyId();
        
    }, [companyId, dispatch]); // Add dependencies
};
export default useGetCompanyById;