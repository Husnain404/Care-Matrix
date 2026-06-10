import React from 'react'
import lab from '../assets/lab.png';
import { Link } from 'react-router-dom'
const Banner = () => {
  return (
    <div className='flex bg-primary rounded-lg px-6 sm:px-10 md:px-14 lg:px-12 my-20  '>
      {/*-----left side-------*/}
      <div className='flex-1 py-8 sm:py-10 md:py-16 lg:py-24 lg:pl-5 '>
        <div className='text-xl sm:text-xl md:text-2xl lg:text-4xl font-semibold text-white'>
            <p>Access your lab profile</p>
            <p className='mt-4'>and test results</p>
        </div>
        <Link 
                   to='/Labpatients' >
          <button className='bg-white text-sm sm:text-base text-gray-600 px-8 py-3 rounded-full mt-6 hover:scale-105 transition-all'>Lab</button>
        </Link>      
      </div>
    
    
    {/*-----right side-------*/}
    <div className='hidden md:block md:w-1/2 lg:w-[370px] relative ml-auto '>
      
        <img className='w-full absolute bottom-0 right-0 max-w-md' src={lab} alt='' />
    </div>
  </div>
  )
}

export default Banner
