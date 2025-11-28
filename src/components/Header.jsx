import React from 'react'
import { assets } from '../assets/assets'

const Header = () => {
  return (
    <div className='mx-8 sm:mx-16 xl:ml-24 relative'>
        <div className='text-center mt-20 mb-8'>
            <div className='inline-flex items-center justify-center gap-4 px-6 py-1.5 mb-4 border border-primary/40 bg-primary/10 rounded-full text-sm text-primary'>
                <p>New: AI feature integrated</p>
                <img src={assets.star_icon} className='w-2.5' alt="" />
            </div>

            <h1 className='text-3xl sm:text-5xl font-semibold sm:leading-16 text-gray-600'>Where Words Become <br /> <span className='text-primary'>Windows Of Life.</span> 
            </h1>

            <p className="my-5 sm:my-6 max-w-2xl mx-auto text-gray-500 leading-relaxed text-center font-serif italic">
            <span className="text-primary text-3xl font-semibold not-italic">So,</span> 
            grab a cup of tea, take a deep breath, and step into a world of stories that are 
            simple yet powerful. <span className="font-bold text-primary">TrueTales</span> is your 
            corner of the internet to relax, reflect, and rediscover the magic of everyday life.
            </p>

            <form className="flex justify-between max-w-lg max-sm:scale-90 mx-auto border border-gray-300 bg-white rounded-full shadow-sm overflow-hidden">
            <input 
            type="text" 
            placeholder="Search for Stories..." 
            required 
            className="w-full pl-4 pr-2 py-2 text-sm outline-none font-serif italic placeholder-gray-400" 
            />
            <button 
            type="submit" 
            className="bg-primary text-white px-5 py-1.5 m-1 rounded-full text-sm hover:scale-105 hover:shadow-md transition-all cursor-pointer"
            >Search</button></form>


        </div>
        <img src={assets.gradientBackground} alt="" className='absolute -top-50 -z-1 opacity-50' />
    </div>
  )
}

export default Header