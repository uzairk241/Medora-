import React from 'react'
import { specialityData } from '../assets/assets'
import { Link } from 'react-router-dom'
import * as Icons from 'lucide-react'

const SpecialityMenu = () => {
    return (
        <div id='speciality' className='flex flex-col items-center gap-8 py-10 '>
            
            {/* Header: More elegant with a bottom divider */}
            <div className='text-center px-6'>
                <h1 className='text-3xl md:text-5xl font-black text-gray-900 tracking-tight'>
                    Medical <span className='text-primary'>Specialities</span>
                </h1>
                <div className='h-1.5 w-12 bg-primary mx-auto mt-4 rounded-full'></div>
                <p className='mt-6 max-w-xl mx-auto text-sm md:text-base text-gray-500 font-medium leading-relaxed'>
                    Find specialized care by browsing through our verified departments. 
                    Simple, fast, and secure booking.
                </p>
            </div>
            
            <div className='w-full overflow-x-auto pt-6 
                            scrollbar-thin scrollbar-track-transparent scrollbar-thumb-teal-200/50 
                            hover:scrollbar-thumb-primary transition-all duration-300
                            snap-x snap-mandatory flex md:justify-center gap-6 md:gap-12'>
                
                {specialityData.map((item, index) => {
                    const IconComponent = Icons[item.icon] || Icons.Stethoscope;

                    return (
                        <Link 
                            key={index}
                            to={`/doctors/${item.speciality}`} 
                            onClick={() => window.scrollTo(0, 0)} 
                            className='flex flex-col items-center flex-shrink-0 group snap-center min-w-[110px]'
                        >
                            {/* Icon Box: Glassmorphism effect on hover */}
                            <div className='relative w-24 h-24 md:w-32 md:h-32 bg-white border border-gray-100 rounded-3xl flex items-center justify-center transition-all duration-500 
                                            group-hover:bg-primary group-hover:border-primary group-hover:shadow-2xl 
                                            group-hover:-translate-y-4 shadow-sm active:scale-95'>
                                
                                <IconComponent 
                                    className='w-10 h-10 md:w-14 md:h-14 text-primary group-hover:text-white transition-all duration-500' 
                                    strokeWidth={1} 
                                />
                                
                                {/* Background Glow on Hover */}
                                <div className='absolute inset-0 bg-primary/20 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500'></div>
                            </div>

                            {/* Text: Styled for better visibility */}
                            <p className='mt-6 text-[12px] md:text-sm font-bold text-gray-800 group-hover:text-primary transition-all tracking-tight'>
                                {item.speciality}
                            </p>
                            
                            {/* Modern Dot Indicator instead of bar */}
                            <div className='h-1.5 w-1.5 bg-primary rounded-full mt-2 opacity-0 group-hover:opacity-100 transition-all scale-0 group-hover:scale-100'></div>
                        </Link>
                    )
                })}
            </div>

            {/* Visual Aid for Mobile */}
            <div className='flex items-center gap-2 text-gray-400 md:hidden'>
                <Icons.MoveLeft size={14} className='animate-bounce-x' />
                <span className='text-[10px] font-bold uppercase tracking-widest'>Swipe to Explore</span>
                <Icons.MoveRight size={14} className='animate-bounce-x' />
            </div>
        </div>
    )
}

export default SpecialityMenu