import { Search } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { Button } from '../ui/button'
import { setsearchqueryjobs } from '@/redux/jobslice'
import { useDispatch } from 'react-redux'
const HeroSection = () => {
  const [input, setinput] = useState("")
const dispatch=useDispatch()
useEffect(() => {
 dispatch(setsearchqueryjobs(input))
}, [input])

  return (
    <div>
      <div className='flex flex-col items-center mt-5 '>
        <h2 className='text-1xl text-[#F83002] bg-gray-200 w-[200px] text-center rounded-[8px] h-[26px] justify-center'>No. 1 Job Hunt Website</h2>
        <h1 className='text-5xl font-bold text-center mt-8'>Search Apply & <br /> Get Your   <span className='text-[#663ABB]'> Dream Jobs</span></h1>
        <p className='mt-5'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis nesciunt optio possimus voluptatum, exercitationem nisi quas.</p>
        <div className='flex w-[40%] shadow-lg border border-gray-200 pl-3 rounded-full items-center gap-4 mx-auto mt-5'>
                    <input
                        type="text"
                        value={input}
                        placeholder='Find your dream jobs'
                       onChange={(e)=>setinput(e.target.value)}
                        className='outline-none border-none w-full'

                    />
                    <Button className="rounded-r-full bg-[#6A38C2]">
                        <Search className='h-9 w-9' />
                    </Button>
                </div>
      </div>
    </div>
  )
}

export default HeroSection
