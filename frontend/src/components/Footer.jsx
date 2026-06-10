import React from 'react'
import carematrixlogo from "../assets/carematrixlogo.png"; 

const Footer = () => {
  return (
    <div className='md:mx-10'>
       <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
           {/*------Left side---------*/}
           <div>
              <img className='mb-5 w-40' src={carematrixlogo} alt='' />
              <p className='w-full md:w-2/3 text-gray-600 leading-6'>An HMS System that enhances patient care and hospital operations through biometric verification, departmental integration, automated financial transactions, and secure, centralized patient history management.</p>
           </div>
           {/*------Center side---------*/}
           <div>
              <p className='text-xl font-medium mb-5'>COMPANY</p>
              <ul className='flex flex-col gap-2 text-gray-600'>
                 <li>HOME</li>
                 <li>OPD</li>
                 <li>LAB</li>
                 <li>ABOUT US</li>

              </ul>
           </div>
           {/*------Right side---------*/}
           <div>
               <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
               <ul className='flex flex-col gap-2 text-gray-600'>
                <li>+92-317-7309949</li>
                <li>carematrix21@gmail.com</li>  
               </ul>
           </div>
       </div>
       {/*------Copyright section-------*/}
       <div>
         <hr/>
         <p className='py-5 text-sm text-center'>Copyright 2025@ Care Matrix - All Right Reserved </p>
       </div>
    </div>
  )
}

export default Footer
