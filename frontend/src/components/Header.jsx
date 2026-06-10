import React from 'react'
import { Link } from 'react-router-dom'
import arrow_icon from '../assets/arrow_icon.svg'
import header_img from '../assets/header_img.png'

const Header = () => {
  return (
    <div className='flex flex-col md:flex-row flex-wrap bg-primary rounded-lg px-6 md:px-10 lg:px-20'>
      {/*------left side--------*/}
      <div className='md:w-1/2 flex flex-col items-start justify-center gap-4 py-10 m-auto md:py-[10vw] md:mb-[-30px]'>
         <p className='text-2xl md:text-3xl lg:text-4xl text-white font-semibold leading-tight md:leading-tight lg:leading-tight '>
          Take the first step <br /> towards better health
         </p>
         <div className='flex flex-col md:flex-row items-center gap-3 text-white text-sm font-light'>
            <p>
              Register now for personalized,
              <br className='hidden sm:block'/>integrated care!
            </p>
         </div>
         <Link 
           to='/Registration'  
           className='flex items-center gap-2 bg-white px-8 py-3 rounded-full text-gray-600 text-sm m-auto md:m-0 hover:scale-105 transition-all duration-300'
         >
          Register <img className='w-3' src={arrow_icon} alt='Arrow icon' />
        
         </Link>
      </div>
      {/*------right side--------*/}
      <div className='md:w-1/2 relative'>
           <img className='w-full md:absolute bottom-0 h-auto rounded-lg' src={header_img} alt='Header' />
      </div>
    </div>
  )
}

export default Header
