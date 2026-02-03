import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext'
import { useNavigate, useParams } from 'react-router-dom'
import { Filter, X, ChevronRight, Stethoscope, Baby, Sparkles, Brain, Activity, Pill } from 'lucide-react'

const Doctors = () => {
  const { speciality } = useParams()
  const [filterDoc, setFilterDoc] = useState([])
  const [showFilter, setShowFilter] = useState(false)
  const navigate = useNavigate();
  const { doctors } = useContext(AppContext)

  const getIcon = (cat) => {
    switch (cat) {
      case 'General physician': return <Stethoscope size={18} />;
      case 'Gynecologist': return <Baby size={18} />;
      case 'Dermatologist': return <Sparkles size={18} />;
      case 'Pediatricians': return <Pill size={18} />;
      case 'Neurologist': return <Brain size={18} />;
      case 'Gastroenterologist': return <Activity size={18} />;
      default: return <Stethoscope size={18} />;
    }
  }

  const applyFilter = () => {
    if (speciality) {
      setFilterDoc(doctors.filter(doc => doc.speciality === speciality))
    } else {
      setFilterDoc(doctors)
    }
  }

  useEffect(() => {
    applyFilter()
  }, [doctors, speciality])

  const activeClass = (cat) => 
    speciality === cat 
    ? 'bg-primary text-white border-primary font-bold shadow-md shadow-primary/20' 
    : 'bg-white text-gray-500 border-gray-100 hover:border-primary/30 hover:bg-gray-50'

  return (
    <div className='py-8 px-4 md:px-10 lg:px-16 max-w-[1600px] mx-auto'>
      
      <div className='mb-10'>
        <h1 className='text-3xl font-black text-gray-900 tracking-tight'>
          Verified <span className='text-primary'>Specialists</span>
        </h1>
        <p className='text-gray-500 text-sm mt-1 font-medium'>Find and book the best doctors in your area.</p>
      </div>
      
      <div className='flex flex-col lg:flex-row items-start gap-8'>
        
        <div className='w-full lg:w-72 lg:sticky lg:top-24 z-20 flex-shrink-0'>
          
          <button 
            onClick={() => setShowFilter(!showFilter)} 
            className={`w-full py-3.5 px-5 rounded-2xl flex items-center justify-between text-sm font-bold transition-all lg:hidden mb-6 border shadow-sm ${showFilter ? 'bg-gray-900 text-white border-gray-900' : 'bg-white text-primary border-primary/20'}`}
          >
            <div className='flex items-center gap-2'>
              <Filter size={18} />
              {showFilter ? 'Hide Filters' : 'Filter by Speciality'}
            </div>
            {showFilter ? <X size={18} /> : <ChevronRight size={18} />}
          </button>

          <div className={`flex-col gap-2.5 transition-all duration-300 ${showFilter ? 'flex' : 'hidden lg:flex'}`}>
            <p className='text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2 px-1'>Browse Categories</p>
            {['General physician', 'Gynecologist', 'Dermatologist', 'Pediatricians', 'Neurologist', 'Gastroenterologist'].map((cat) => (
              <div 
                key={cat}
                onClick={() => {
                   speciality === cat ? navigate('/doctors') : navigate(`/doctors/${cat}`);
                   if(window.innerWidth < 1024) setShowFilter(false); // Mobile pe auto-close
                }} 
                className={`w-full pl-5 py-3.5 pr-4 border rounded-2xl transition-all duration-300 cursor-pointer flex items-center justify-between group ${activeClass(cat)}`}
              >
                <div className='flex items-center gap-3'>
                  <span className={`${speciality === cat ? 'text-white' : 'text-primary'}`}>{getIcon(cat)}</span>
                  <span className='text-[13px] font-semibold tracking-tight'>{cat}</span>
                </div>
                <ChevronRight size={14} className={`transition-transform duration-300 ${speciality === cat ? 'opacity-100 translate-x-1' : 'opacity-0 group-hover:opacity-40'}`} />
              </div>
            ))}
          </div>
        </div>

        <div className='flex-1 w-full'>
          {filterDoc.length > 0 ? (
            <div className='grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6'>
              {filterDoc.map((item, index) => (
                <div 
                  key={index}
                  onClick={() => { navigate(`/appointment/${item._id}`); window.scrollTo(0, 0) }} 
                  className='group bg-white rounded-[2rem] border border-gray-100 overflow-hidden cursor-pointer hover:shadow-2xl hover:shadow-primary/5 hover:-translate-y-2 transition-all duration-500'
                >
                  <div className='relative overflow-hidden bg-slate-50 aspect-square'>
                    <img className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-700' src={item.image} alt={item.name} />
                    
                    <div className={`absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1 rounded-full backdrop-blur-md border ${item.available ? 'bg-teal-50/90 border-teal-200 text-teal-700' : 'bg-gray-50/80 border-gray-200 text-gray-500'} text-[10px] font-black shadow-sm`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${item.available ? 'bg-teal-500' : 'bg-gray-400'}`}></span>
                      {item.available ? 'AVAILABLE' : 'AWAY'}
                    </div>
                  </div>

                  <div className='p-5'>
                    <h3 className='text-gray-900 text-lg font-bold tracking-tight group-hover:text-primary transition-colors truncate'>{item.name}</h3>
                    <p className='text-primary text-[10px] font-black uppercase tracking-widest mt-1.5'>{item.speciality}</p>
                    
                    <div className='mt-6 pt-4 border-t border-gray-50 flex items-center justify-between'>
                       <p className='text-[10px] font-bold text-gray-400 uppercase tracking-widest'>View Profile</p>
                       <div className='w-7 h-7 rounded-full bg-secondary flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all'>
                         <ChevronRight size={14} />
                       </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className='flex flex-col items-center justify-center py-24 text-center bg-gray-50/40 rounded-[3rem] border-2 border-dashed border-gray-100'>
              <div className='bg-white p-6 rounded-full shadow-sm mb-4 text-gray-200'>
                 <Stethoscope size={40} />
              </div>
              <p className='text-gray-400 font-bold'>No specialists found in this category.</p>
              <button onClick={() => navigate('/doctors')} className='mt-3 text-primary text-sm font-bold hover:underline'>Clear Filters</button>
            </div>
          )}
        </div>

      </div>
    </div>
  )
}

export default Doctors