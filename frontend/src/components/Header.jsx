import React from 'react'
import { assets } from '../assets/assets'
import { ArrowRight, ShieldCheck } from 'lucide-react'
import { Icons } from 'react-toastify'

const Header = () => {
    return (
        /* Change: Softened the gradient with a deeper, matte teal and added a subtle pattern overlay */
        <div className='flex flex-col md:flex-row flex-wrap bg-[#076a5f] bg-[radial-gradient(circle_at_top_right,_#10b98120,_transparent)] rounded-3xl px-6 md:px-10 lg:px-20 shadow-2xl overflow-hidden relative border border-white/10'>
            
            {/* Background Texture Overlay: Isse color "flat" nahi lagta */}
            <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>

            {/* --------- Header Left --------- */}
            <div className='md:w-1/2 flex flex-col items-start justify-center gap-6 py-12 m-auto md:py-[8vw] z-10'>
                
                {/* Badge: Softened the colors for less contrast */}
                <div className='inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full text-teal-50 text-[10px] sm:text-xs font-medium backdrop-blur-md self-start shadow-inner'>
                    <span className='w-2 h-2 bg-teal-400 rounded-full animate-pulse shadow-[0_0_8px_#2dd4bf]'></span>
                    Trusted Healthcare Partner
                </div>
                
                <h1 className='text-4xl sm:text-5xl md:text-5xl lg:text-7xl text-white font-bold leading-[1.1] text-left tracking-tight'>
                    Your Health, <br className='hidden lg:block' /> <span className='text-teal-300'>Simplified.</span>
                </h1>

                <p className='text-teal-50/80 text-sm md:text-base leading-relaxed text-left max-w-md'>
                    Connect with world-class specialists in minutes. Professional medical advice, 
                    delivered with care and precision, right to your doorstep.
                </p>

                {/* Profile Group: Simplified for a cleaner look */}
                <div className='flex items-center gap-3'>
                    <img className='w-16 md:w-20 drop-shadow-xl border-2 border-white/10 rounded-full' src={assets.group_profiles} alt="Team" />
                    <div className='h-8 w-[1px] bg-white/20 hidden sm:block'></div>
                    <p className='text-xs text-teal-100/70 hidden sm:block italic'>Join 50k+ healthy users</p>
                </div>

                {/* Button: Changed to a more premium Solid-to-Glass transition */}
                <a href='#speciality' className='group flex items-center gap-3 bg-white text-[#076a5f] px-8 py-4 rounded-2xl font-bold shadow-lg hover:bg-teal-50 transition-all duration-300 active:scale-95 self-start mt-4'>
                    Explore Specialists
                    <ArrowRight size={20} className='group-hover:translate-x-1 transition-transform' />
                </a>
            </div>

            {/* --------- Header Right --------- */}
            <div className='md:w-1/2 relative flex justify-end items-end z-10 mt-10 md:mt-0'>
                {/* Image: Added a subtle fade-in effect and glow behind it */}
                <div className='absolute inset-0 bg-radial-gradient from-teal-400/10 to-transparent blur-3xl'></div>
                <img 
                    className='w-full md:w-[95%] h-auto rounded-t-xl object-contain drop-shadow-[0_-10px_25px_rgba(0,0,0,0.1)] grayscale-[10%] hover:grayscale-0 transition-all duration-700' 
                    src={assets.header_img} 
                    alt="Doctor" 
                />
                
                {/* Floating Card: Added for that "Better" UI feel */}
                <div className='absolute top-20 left-0 bg-white/10 backdrop-blur-xl border border-white/20 p-4 rounded-2xl hidden lg:block animate-bounce-slow'>
                    <div className='flex items-center gap-3'>
                        <div className='w-10 h-10 bg-teal-400 rounded-lg flex items-center justify-center'>
                             <ShieldCheck className='text-white' size={24} />
                        </div>
                        <div>
                            <p className='text-white text-xs font-bold'>100% Secure</p>
                            <p className='text-teal-200 text-[10px]'>Verified Doctors</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}



export default Header