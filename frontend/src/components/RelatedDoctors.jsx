import React, { useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import { ChevronRight } from 'lucide-react'

const RelatedDoctors = ({ speciality, docId }) => {

    const navigate = useNavigate()
    const { doctors } = useContext(AppContext)
    const [relDoc, setRelDoc] = useState([])

    useEffect(() => {
        if (doctors.length > 0 && speciality) {
            const doctorsData = doctors.filter((doc) => doc.speciality === speciality && doc._id !== docId)
            setRelDoc(doctorsData.slice(0, 5)) 
        }
    }, [doctors, speciality, docId])

    return (
        <div className='flex flex-col gap-6 my-16 px-4 md:px-0'>
            
            {/* Header: Left aligned for modern look */}
            <div className='flex justify-between items-end'>
                <div className='space-y-1'>
                    <h1 className='text-xl md:text-2xl font-black text-gray-900 tracking-tight'>
                        Similar <span className='text-primary'>Specialists</span>
                    </h1>
                    <p className='text-xs md:text-sm text-gray-500 font-medium'>
                        Experts in {speciality} you might like.
                    </p>
                </div>
                <button 
                    onClick={() => navigate('/doctors')} 
                    className='text-xs font-bold text-primary flex items-center gap-1 hover:underline'
                >
                    View All <ChevronRight size={14}/>
                </button>
            </div>
            
            {/* Scroll/Grid Container: 
                Mobile: Horizontal Scroll
                Desktop: Static Grid 
            */}
            <div className='w-full flex overflow-x-auto pb-4 gap-4 no-scrollbar sm:grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 sm:overflow-visible'>
                {relDoc.map((item, index) => (
                    <div 
                        key={index}
                        onClick={() => { navigate(`/appointment/${item._id}`); window.scrollTo(0, 0) }} 
                        className='group min-w-[200px] sm:min-w-0 bg-white border border-gray-100 rounded-2xl overflow-hidden cursor-pointer hover:shadow-lg transition-all duration-300'
                    >
                        {/* Compact Image Container */}
                        <div className='aspect-square overflow-hidden bg-slate-50'>
                            <img 
                                className='w-full h-full object-cover group-hover:scale-110 transition-transform duration-500' 
                                src={item.image} 
                                alt={item.name} 
                            />
                        </div>

                        {/* Text Content: Reduced Padding */}
                        <div className='p-4'>
                            <div className={`flex items-center gap-1.5 text-[10px] font-bold mb-1.5 ${item.available ? 'text-teal-600' : "text-gray-400"}`}>
                                <div className={`w-1.5 h-1.5 rounded-full ${item.available ? 'bg-teal-600 animate-pulse' : "bg-gray-400"}`}></div>
                                <p>{item.available ? 'AVAILABLE' : "OFFLINE"}</p>
                            </div>
                            
                            <p className='text-gray-900 text-sm font-bold truncate group-hover:text-primary transition-colors'>
                                {item.name}
                            </p>
                            <p className='text-gray-500 text-[11px] font-medium'>
                                {item.speciality}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default RelatedDoctors