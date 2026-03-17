import { setallapplicants } from '@/redux/application'
import { useDispatch, useSelector } from 'react-redux'
// import Application_table from './Application_table'
import { useParams } from 'react-router-dom'
import React, { useEffect } from 'react'
import Navbar from '../shared/Navbar'
import { APPLICATION_API_END_POINT } from '@/utils/apis'
import axios from 'axios'
import Application_table from './Application_table'

const Applicants = () => {
  const params=useParams()
  const {allapplicants}=useSelector(store=>store.application)
  const dispatch=useDispatch()
  const jobid=params.id
  useEffect(() => {
  
    
    const fetch=async()=>{
    try{
      const res=await axios.get(`${APPLICATION_API_END_POINT}/${params.id}/getApplicants`,{
        withCredentials:true})
        if(res.data.success){
    
  dispatch(setallapplicants(res.data.job))
  }
  
}catch(error){
  console.log("e",error)
}
}
fetch()
}, [])

  return (
    <div>
      <Navbar></Navbar>
      <div className='mx-auto max-w-7xl'>
                <h1 className='my-5 text-xl font-bold'>Applicants {allapplicants?.applications
?.length}</h1>
               
                <Application_table/>
            </div>
    </div>
  )
}

export default Applicants








