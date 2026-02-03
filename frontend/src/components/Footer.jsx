import React from 'react'
import { assets } from '../assets/assets'
import { Mail, Phone, Globe, Linkedin, Twitter, Instagram, ArrowUp } from 'lucide-react'

const Footer = () => {
  return (
    <div className='md:mx-10 border-t pt-20'>
      <div className='flex flex-col sm:grid grid-cols-[2fr_1fr_1fr] gap-12 md:gap-24 mb-16 text-sm px-4 sm:px-0'>

        <div className='flex flex-col gap-6'>
          <div className='flex items-center gap-2'>
            <div className='bg-primary text-white w-9 h-9 flex items-center justify-center rounded-xl font-bold text-xl shadow-lg shadow-primary/20'>M</div>
            <span className='text-2xl font-black tracking-tighter text-gray-900'>Medora<span className='text-primary'>.</span></span>
          </div>
          <p className='w-full md:w-4/5 text-gray-500 leading-7 font-medium'>
            Bridging the gap between patients and elite healthcare professionals. 
            Experience a seamless, secure, and rapid booking journey designed for 2026's healthcare standards.
          </p>
          
          <div className='flex items-center gap-2 text-[10px] font-bold text-primary uppercase tracking-[0.2em]'>
            <span className='flex h-2 w-2 relative'>
              <span className='animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75'></span>
              <span className='relative inline-flex rounded-full h-2 w-2 bg-primary'></span>
            </span>
            System Status: Operational
          </div>
        </div>

        <div className='flex flex-col'>
          <p className='text-gray-900 font-bold mb-6 tracking-widest text-xs uppercase'>Platform</p>
          <ul className='flex flex-col gap-4 text-gray-500 font-semibold'>
            {['Home', 'Our Specialists', 'Privacy Framework', 'Terms of Service'].map((item) => (
              <li key={item} className='hover:text-primary hover:translate-x-1 cursor-pointer transition-all duration-300 flex items-center gap-2 group'>
                <div className='w-0 h-[2px] bg-primary group-hover:w-3 transition-all'></div>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className='flex flex-col'>
          <p className='text-gray-900 font-bold mb-6 tracking-widest text-xs uppercase'>Get In Touch</p>
          <ul className='flex flex-col gap-5 text-gray-500'>
            <li className='flex items-center gap-3 font-bold text-gray-700'>
               <div className='p-2 bg-secondary rounded-lg text-primary'><Phone size={16} /></div>
               +1-800-MEDORA-01
            </li>
            <li className='flex items-center gap-3 font-semibold hover:text-primary cursor-pointer transition-colors group'>
               <div className='p-2 bg-secondary rounded-lg text-primary group-hover:bg-primary group-hover:text-white transition-all'><Mail size={16} /></div>
               care@medora-health.com
            </li>
            <li className='flex items-center gap-3 font-semibold italic text-xs'>
               <Globe size={14} className='text-gray-300' />
               Global Operations HQ
            </li>
          </ul>
        </div>
      </div>

      <div className='py-10 border-t border-gray-50 px-4 sm:px-0'>
        <div className='flex flex-col md:flex-row justify-between items-center gap-8'>
          <div className='text-center md:text-left'>
            <p className='text-xs text-gray-400 font-medium'>
              &copy; {new Date().getFullYear()} Medora Healthcare Systems. 
              <span className='hidden sm:inline'> | </span> 
              <br className='sm:hidden' />
              Crafting the future of medical care.
            </p>
          </div>

          <div className='flex gap-4'>
            {[
              { icon: <Linkedin size={18} />, label: 'LinkedIn' },
              { icon: <Twitter size={18} />, label: 'Twitter' },
              { icon: <Instagram size={18} />, label: 'Instagram' }
            ].map((social, idx) => (
              <button 
                key={idx} 
                className='w-10 h-10 flex items-center justify-center rounded-2xl bg-gray-50 text-gray-400 hover:bg-primary hover:text-white hover:-translate-y-1 hover:shadow-lg transition-all duration-300'
                aria-label={social.label}
              >
                {social.icon}
              </button>
            ))}
          </div>
          
          <button 
            onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
            className='p-3 bg-gray-900 text-white rounded-full hover:bg-primary transition-colors'
          >
            <ArrowUp size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}

export default Footer