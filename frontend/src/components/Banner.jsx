import React from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import { UserPlus } from 'lucide-react'

const Banner = () => {
    const navigate = useNavigate()

    return (
        <div className='relative overflow-hidden bg-[#076a5f] bg-[radial-gradient(circle_at_bottom_left,_#10b98120,_transparent)] rounded-[2.5rem] md:mx-10 shadow-2xl border border-white/5'>
            
            <div className='absolute top-[-20px] left-[-20px] w-64 h-64 bg-teal-400/10 rounded-full blur-[100px]'></div>
            <div className='absolute bottom-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-[120px]'></div>

            <div className='flex flex-col md:flex-row items-center relative z-10'>
                
                <div className='flex-1 py-12 px-8 sm:px-12 md:py-20 lg:py-24 lg:pl-16 text-left'>
                    <div className='inline-flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full text-[10px] text-teal-200 font-bold tracking-widest uppercase mb-6'>
                        <span className='w-1.5 h-1.5 bg-teal-300 rounded-full animate-pulse'></span>
                        Quick Registration
                    </div>
                    
                    <div className='text-3xl sm:text-4xl md:text-4xl lg:text-5xl font-bold text-white leading-[1.2]'>
                        <p>Ready to prioritize</p>
                        <p className='text-teal-300 italic'>your well-being?</p>
                    </div>

                    <p className='text-teal-50/70 mt-6 max-w-sm text-sm sm:text-base leading-relaxed'>
                        Join over <span className='text-white font-bold'>10,000+</span> monthly active users and book your first consultation in less than 2 minutes.
                    </p>

                    <button 
                        onClick={() => { navigate('/login'); window.scrollTo(0, 0) }} 
                        className='group flex items-center gap-3 bg-white text-[#076a5f] font-bold px-8 py-4 rounded-2xl mt-10 hover:bg-teal-50 hover:shadow-[0_15px_30px_rgba(0,0,0,0.2)] hover:scale-105 transition-all active:scale-95 text-sm sm:text-base shadow-lg'
                    >
                        <UserPlus size={20} />
                        Create Account
                    </button>
                </div>

                <div className='hidden md:block md:w-1/2 lg:w-[450px] relative self-end pr-10'>
                    <img 
                        className='w-full h-auto drop-shadow-[-10px_10px_20px_rgba(0,0,0,0.3)]' 
                        src={assets.appointment_img} 
                        alt="Doctor Appointment" 
                    />
                    
                    <div className='absolute top-20 right-0 bg-white/10 backdrop-blur-md border border-white/20 p-3 rounded-2xl rotate-3'>
                        <p className='text-white text-[10px] font-bold uppercase tracking-tighter'>Verified Specialists</p>
                        <div className='flex gap-1 mt-1'>
                            {[1,2,3,4,5].map(i => <div key={i} className='w-1.5 h-1.5 bg-teal-400 rounded-full'></div>)}
                        </div>
                    </div>
                </div>
            </div>

            <div className='md:hidden absolute bottom-[-50px] right-[-50px] w-40 h-40 bg-teal-400/20 rounded-full blur-3xl'></div>
        </div>
    )
}

export default Banner