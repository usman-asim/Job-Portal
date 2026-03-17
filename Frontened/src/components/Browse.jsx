import React, { useEffect, useState } from 'react'
import Navbar from './shared/Navbar'
import JobinJob from './JobinJob'
import { useSelector } from 'react-redux'
// import Jobcard from './shared/Jobcard'
import { all } from 'axios'
import Getalljob from './hooks/Use_Get_all_job'
// Navbar
const Browse = () => {

  Getalljob();
  const {alljobs}=useSelector(store=>store.job)
  const {casoualqueryjob}=useSelector(store=>store.job)
  const [filterjob, setfilterjob] = useState(alljobs)

useEffect(() => {
 
  const filteredjob=alljobs.length>=0 &&
  alljobs.filter((job)=>{
    return job.jobtitle.trim().toLowerCase().includes(casoualqueryjob.toLowerCase().toString())
  })
  setfilterjob(filteredjob)
 
}, [casoualqueryjob])





  return (
    <div> 
      <Navbar></Navbar>
     <div>
<h1 className='mt-2 text-3xl font-bold text-center'>Search Result {filterjob.length}</h1>

<div className='grid grid-cols-3 gap-5 p-4'>{
  filterjob.length>0?
  filterjob.map((job,index)=>(
    <JobinJob key={job.id} job={job}/>
  )):<h1 className='text-2xl font-bold pt-4 pl-12 whitespace-nowrap mr-20  '>No Job Found Against  <span className='text-[#F83002] whitespace-nowrap'>"{casoualqueryjob}"</span></h1>
}</div>
     </div>
    </div>
  )
}

export default Browse;
