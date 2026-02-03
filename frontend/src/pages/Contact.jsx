import React from 'react'
import { assets } from '../assets/assets'
import { Mail, Phone, MapPin, Briefcase, ChevronRight } from 'lucide-react'

const Contact = () => {
  return (
    <div className='pb-20 max-w-6xl mx-auto px-4 md:px-0'>
      
      <div className='text-center pt-12 mb-12'>
        <p className='text-[10px] font-black text-primary uppercase tracking-[0.3em] mb-2'>Contact Us</p>
        <h1 className='text-3xl md:text-4xl font-black text-gray-900 tracking-tight'>
          Get In <span className='text-primary'>Touch</span>
        </h1>
        <div className='h-1 w-12 bg-primary mx-auto mt-4 rounded-full'></div>
      </div>

      <div className='flex flex-col lg:flex-row items-stretch justify-center gap-10'>
        
        <div className='w-full lg:w-1/2 group'>
          <div className='relative h-full overflow-hidden rounded-[2.5rem] shadow-2xl'>
            <img 
              className='w-full h-full object-cover group-hover:scale-110 transition-transform duration-700' 
              src={assets.contact_image} 
              alt="Medora Office" 
            />
            <div className='absolute inset-0 bg-gradient-to-t from-gray-900/40 to-transparent'></div>
          </div>
        </div>

        <div className='w-full lg:w-1/2 flex flex-col justify-between gap-8 bg-white border border-gray-100 p-8 md:p-10 rounded-[2.5rem] shadow-sm'>
          
          <div className='space-y-6'>
            <div>
              <h2 className='text-xl font-bold text-gray-900 tracking-tight flex items-center gap-2 mb-4'>
                <MapPin size={20} className='text-primary' /> HEADQUARTERS
              </h2>
              <p className='text-gray-500 font-medium leading-relaxed text-sm ml-7'>
                Suite 750, Medora Tower <br /> 
                Downtown Medical District, NY 10001
              </p>
            </div>

            <div className='h-px bg-gray-50 w-full ml-7'></div>

            <div>
              <h2 className='text-xl font-bold text-gray-900 tracking-tight flex items-center gap-2 mb-4'>
                <Phone size={20} className='text-primary' /> CONNECT
              </h2>
              <div className='ml-7 space-y-2'>
                <p className='text-gray-500 font-medium text-sm'>Hotline: <span className='text-gray-900 font-bold'>+1 (212) 888-0450</span></p>
                <p className='text-gray-500 font-medium text-sm'>Support: <span className='text-gray-900 font-bold'>hello@medora-care.com</span></p>
              </div>
            </div>
          </div>

          <div className='bg-secondary/40 p-6 rounded-3xl border border-secondary/50 mt-4'>
            <h3 className='text-sm font-black text-gray-900 uppercase tracking-widest flex items-center gap-2 mb-2'>
              <Briefcase size={16} className='text-primary' /> Careers
            </h3>
            <p className='text-gray-500 text-xs font-medium mb-5 leading-relaxed'>
              We're always looking for certified specialists and medical staff to join our growing global team.
            </p>
            <button className='w-full md:w-auto flex items-center justify-center gap-2 bg-gray-900 text-white px-8 py-3.5 rounded-xl text-xs font-bold hover:bg-primary transition-all duration-300 shadow-lg shadow-gray-200'>
              VIEW OPPORTUNITIES <ChevronRight size={14} />
            </button>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Contact