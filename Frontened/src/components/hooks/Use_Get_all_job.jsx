import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setalljobs } from "@/redux/jobslice";
import { JOB_API_END_POINT } from '@/utils/apis';
import axios from 'axios';
// JOB_API_END_POINT
// useSelector
const Getalljob = () => {


    const {alljobs}=useSelector(store=>store.job)
    const dispatch=useDispatch()
    useEffect(() => {
      
    
    const joball=async()=>{
    try{
  
      const jobres=await axios.get(`${JOB_API_END_POINT}/getalljobs`,{withCredentials:true})
      if(jobres.data.success){
        dispatch(setalljobs(jobres.data.jobs))
  
      }
    }catch(error){
  console.log("error in job get")
    }}
    joball();

}, [])

  
}

export default Getalljob;
