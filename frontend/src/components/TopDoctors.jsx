import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import { ArrowUpRight } from 'lucide-react'

const TopDoctors = () => {

    const navigate = useNavigate()
    const { doctors } = useContext(AppContext)

    return (
        <div className='flex flex-col items-center gap-8 my-20 text-gray-800 px-4 md:px-10'>
            
            {/* Header Section */}
            <div className='text-center space-y-3'>
                <h2 className='text-primary font-bold tracking-[0.2em] uppercase text-xs md:text-sm'>
                    Our Medical Board
                </h2>
                <h1 className='text-3xl md:text-5xl font-extrabold tracking-tight text-gray-900'>
                    Meet Our <span className='text-primary'>Elite Specialists</span>
                </h1>
                <p className='max-w-2xl mx-auto text-sm md:text-base text-gray-500 font-medium leading-relaxed'>
                    Access a network of top-tier practitioners committed to providing 
                    personalized and advanced medical care for you and your family.
                </p>
            </div>

            {/* Responsive Grid System */}
            <div className='w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6 md:gap-8 pt-10'>
                {doctors.slice(0, 10).map((item, index) => (
                    <div 
                        key={index}
                        onClick={() => { navigate(`/appointment/${item._id}`); window.scrollTo(0, 0) }} 
                        className='group bg-white border border-gray-100 rounded-[2rem] overflow-hidden cursor-pointer hover:shadow-2xl hover:border-primary/20 transition-all duration-500 relative flex flex-col'
                    >
                        {/* Status Badge: Top Left Floating */}
                        <div className={`absolute top-4 left-4 z-20 flex items-center gap-1.5 px-3 py-1 rounded-full backdrop-blur-md border ${item.available ? 'bg-teal-50/80 border-teal-200 text-teal-700' : 'bg-gray-50/80 border-gray-200 text-gray-500'} text-[10px] font-bold shadow-sm`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${item.available ? 'bg-teal-500 animate-pulse' : 'bg-gray-400'}`}></span>
                            {item.available ? 'AVAILABLE' : 'OAW'}
                        </div>

                        {/* Image: Cleaner Background & Subtle Zoom */}
                        <div className='aspect-[4/5] overflow-hidden bg-gradient-to-b from-[#f8fcfc] to-[#e6f2f1]'>
                            <img 
                                className='w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700' 
                                src={item.image} 
                                alt={item.name} 
                            />
                        </div>

                        {/* Info Section */}
                        <div className='p-6 bg-white relative'>
                            {/* Floating Arrow Icon */}
                            <div className='absolute -top-6 right-6 w-12 h-12 bg-primary text-white rounded-2xl flex items-center justify-center shadow-lg transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300'>
                                <ArrowUpRight size={24} />
                            </div>

                            <p className='text-gray-900 text-xl font-bold tracking-tight mb-1'>{item.name}</p>
                            <p className='text-primary text-sm font-bold uppercase tracking-wider mb-3'>{item.speciality}</p>
                            
                            <div className='flex items-center gap-1 text-gray-400 text-xs font-medium'>
                                <span>View doctor's full profile</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* CTA Button: More Premium Look */}
            <button 
                onClick={() => { navigate('/doctors'); window.scrollTo(0, 0) }} 
                className='group relative mt-16 overflow-hidden bg-gray-900 text-white px-16 py-5 rounded-2xl font-bold transition-all duration-300 hover:shadow-[0_20px_40px_rgba(0,0,0,0.2)] active:scale-95'
            >
                <span className='relative z-10'>View Entire Medical Staff</span>
                <div className='absolute inset-0 bg-primary translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300'></div>
            </button>
        </div>
    )
}

export default TopDoctors