import React, { useEffect } from 'react'
import Navbar from './shared/Navbar'
import HeroSection from './shared/HeroSection'
import Carosoul from './shared/Carosoul'
import Latestjob from './shared/Latestjob'
import Footer from './shared/Footer'
import Getalljob from './hooks/Use_Get_all_job'
import { useSelector } from 'react-redux'
import {   useNavigate } from 'react-router-dom'


// Footer
const Home = () => {
  const navigate=useNavigate()
  const {user}=useSelector((store)=>store.auth)
  useEffect(() => {
   
    if(user?.role=="recuiter"){navigate("/Companies")}
  }, [])
  

  Getalljob();
  return (
    <div>
      <Navbar/>
      <HeroSection></HeroSection>
      <Carosoul></Carosoul>
      <Latestjob></Latestjob>
      <Footer></Footer>
    </div>
  )
}

export default Home
