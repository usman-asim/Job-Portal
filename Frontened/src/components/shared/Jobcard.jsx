import { Badge } from "@/components/ui/badge"
import React from 'react'
import { Label } from "../ui/label"
// Label
const Jobcard = ({job}) => {
  return (
    <div className="p-3 border-2 shadow-md ">
      <div  className="flex gap-4">
      <Label className="font-bold text-[18px]">Company Name</Label>
      <h1 className="capitalize">{job?.company?.name}</h1>
      </div>

<div  className="flex gap-4">
  <Label className="font-bold text-[18px]">Location</Label>
      <h2 className="capitalize"> {job?.location}</h2>
</div>
<div  className="flex gap-4">
  <Label className="font-bold text-[18px]">Job Title</Label>
      <h3 className="capitalize">{ job?.jobtitle}
      </h3>
</div>
<div className="gap-4">
  <Label className="font-bold text-[18px]">Description</Label>
      <p   className="line-clamp">
        {job?.descryption
        }
      </p>
</div>
      <div className='flex items-center gap-2 mt-4'>
                <Badge className={'text-blue-700 font-bold'} variant="ghost"> {job?.
position} Positions</Badge>
                <Badge className={'text-[#F83002] font-bold capitalize'} variant="ghost" >{job?.jobtype
                }</Badge>
                <Badge className={'text-[#7209b7] font-bold'} variant="ghost">{job?.salary} LPA</Badge>
            </div>
    </div>
  )
}

export default Jobcard
