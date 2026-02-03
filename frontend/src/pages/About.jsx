import React from 'react'
import { assets } from '../assets/assets'
import { Target, Users, Zap, ShieldCheck, HeartPulse, Clock } from 'lucide-react'

const About = () => {
  return (
    <div className="pb-20 max-w-6xl mx-auto px-4 md:px-0">
      
      <div className='text-center pt-12 mb-16'>
        <p className='text-[10px] font-black text-primary uppercase tracking-[0.3em] mb-2'>Our Story</p>
        <h1 className='text-3xl md:text-4xl font-black text-gray-900 tracking-tight'>
          Discover <span className='text-primary'>Medora</span>
        </h1>
        <div className='h-1.5 w-12 bg-primary mx-auto mt-4 rounded-full'></div>
      </div>

      <div className='flex flex-col lg:flex-row gap-16 items-center mb-28'>
        
        <div className='relative group w-full lg:w-1/2'>
          <div className='absolute -inset-4 bg-secondary rounded-[3rem] -z-10 group-hover:scale-105 transition-transform duration-500'></div>
          <img 
            className='w-full rounded-[2.5rem] shadow-2xl object-cover aspect-[4/5] md:aspect-auto' 
            src={assets.about_image} 
            alt="About Medora" 
          />
          <div className='absolute bottom-6 right-6 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-lg border border-white/20 hidden md:block'>
            <p className='text-primary font-black text-xl'>10k+</p>
            <p className='text-gray-500 text-[10px] font-bold uppercase tracking-widest'>Verified Doctors</p>
          </div>
        </div>

        <div className='flex flex-col gap-8 lg:w-1/2'>
          <div className='space-y-4 text-gray-600 leading-relaxed text-base'>
            <p>
              Welcome to <span className='font-bold text-gray-900'>Medora</span>, where we believe healthcare management should be as modern as the medicine itself. We’ve built a platform that removes the friction from finding care, putting the world's best specialists right at your fingertips.
            </p>
            <p>
              By combining intuitive design with cutting-edge medical logistics, Medora bridges the gap between patient needs and clinical expertise. Whether you're booking a routine check-up or a specialized consultation, we ensure the experience is seamless.
            </p>
          </div>

          <div className='bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm relative overflow-hidden group hover:border-primary/20 transition-colors'>
            <div className='absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity'>
              <Target size={80} />
            </div>
            <h2 className='text-xl font-black text-gray-900 mb-3 flex items-center gap-2'>
              <HeartPulse className='text-primary' /> Our Core Vision
            </h2>
            <p className='text-gray-500 text-sm leading-relaxed relative z-10'>
              To redefine the digital healthcare landscape by providing a transparent, user-friendly, and highly efficient ecosystem where patients feel empowered and doctors can focus on what they do best: providing exceptional care.
            </p>
          </div>
        </div>
      </div>

      <div className='mb-12'>
        <h3 className='text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4'>The Medora Advantage</h3>
        <h2 className='text-2xl font-black text-gray-900 uppercase'>Why <span className='text-primary'>Choose Us?</span></h2>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
        <div className='bg-white border border-gray-100 p-10 rounded-[2.5rem] flex flex-col gap-5 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5 group cursor-default'>
          <div className='w-14 h-14 bg-secondary rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500'>
            <Zap size={28} />
          </div>
          <h4 className='font-black text-gray-900 tracking-tight'>ADVANCED PRECISION</h4>
          <p className='text-gray-500 text-sm leading-relaxed'>Our smart algorithms ensure you find the exact specialist tailored to your unique health profile.</p>
        </div>

        <div className='bg-white border border-gray-100 p-10 rounded-[2.5rem] flex flex-col gap-5 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5 group cursor-default'>
          <div className='w-14 h-14 bg-secondary rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500'>
            <Clock size={28} />
          </div>
          <h4 className='font-black text-gray-900 tracking-tight'>TOTAL ACCESSIBILITY</h4>
          <p className='text-gray-500 text-sm leading-relaxed'>Book appointments 24/7 with instant confirmation and seamless multi-device calendar sync.</p>
        </div>

        <div className='bg-white border border-gray-100 p-10 rounded-[2.5rem] flex flex-col gap-5 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5 group cursor-default'>
          <div className='w-14 h-14 bg-secondary rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500'>
            <ShieldCheck size={28} />
          </div>
          <h4 className='font-black text-gray-900 tracking-tight'>SMART MONITORING</h4>
          <p className='text-gray-500 text-sm leading-relaxed'>Automated reminders and a private, encrypted dashboard to securely manage your medical history.</p>
        </div>
      </div>

    </div>
  )
}

export default About