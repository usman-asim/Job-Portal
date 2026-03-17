import React, { useEffect, useState } from 'react'
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '../ui/carousel'
import { Button } from '../ui/button'
import { useDispatch } from 'react-redux'
import { setcasoualqueryjob } from '@/redux/jobslice'
import { useNavigate } from 'react-router-dom'
// setcasoualqueryjob
// setsearchqueryjobs
const skills=[
 "Graphic Designing",
"Feelancing",
"Digial Marketing",
"Video Editor",
"Animationn",
"Web devloping",
"Mobile devloping",
"Repairing"
]

const Carosoul = () => {
  
  const dispatch=useDispatch()
const navigate=useNavigate()
  const jubmitjkillj=(skill)=>{
    dispatch(setcasoualqueryjob(skill))
navigate("/Browse")
  }
  return (
    <div className='justify-center items-center flex w-full mt-6'>
      <Carousel className="w-[40%] text-black text-center">
      <CarouselContent  >
      {
        skills.map((skill,index)=>{

          return  <CarouselItem  key={index} className="  text-black md:basis-1/2 lg-basis-1/4  "> <Button  onClick={()=>jubmitjkillj(skill)} className="rounded-full border-2 bg-gray-100 text-[black]">{skill}</Button></CarouselItem>
        })
      }
      
      </CarouselContent>
  <CarouselNext />
      <CarouselPrevious />
      </Carousel>
    </div>
  )
}

export default Carosoul
