import { setalladminjobs } from '@/redux/jobslice'
import { JOB_API_END_POINT } from '@/utils/apis'
import axios from 'axios'
import React from 'react'
import { useDispatch } from 'react-redux'
import { toast } from 'sonner'
// setalladminjobs   

const Use_get_all_admin_job = async() => {
const dispatch=useDispatch()
  try{
    const res =await axios.get(`${JOB_API_END_POINT}/getAdminJobs`,{withCredentials:true})
if(res.data.success){
  dispatch(setalladminjobs(res.data.jobs))
}
  }catch(error){
    console.log(error)
  }
}

export default Use_get_all_admin_job;
