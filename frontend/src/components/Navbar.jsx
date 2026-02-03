import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets'
import { NavLink, useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

const Navbar = () => {
  const navigate = useNavigate()
  const [showMenu, setShowMenu] = useState(false)
  const { token, setToken, userData } = useContext(AppContext)

  const logout = () => {
    localStorage.removeItem('token')
    setToken(false)
    navigate('/login')
  }

  return (
    <div className='flex items-center justify-between text-sm py-4 mb-5 border-b border-gray-200'>
      <div onClick={() => navigate('/')} className='flex items-center gap-2 cursor-pointer'>
        <div className='bg-primary text-white w-8 h-8 flex items-center justify-center rounded-lg font-bold text-xl'>M</div>
        <span className='text-2xl font-bold tracking-tight text-gray-800'>Medora<span className='text-primary'>.</span></span>
      </div>

      <ul className='md:flex items-start gap-8 font-semibold hidden text-gray-600'>
        <NavLink to='/' className={({isActive}) => isActive ? 'text-primary' : ''}>
          <li className='py-1'>HOME</li>
          <hr className='border-none outline-none h-0.5 bg-primary w-full m-auto hidden' />
        </NavLink>
        <NavLink to='/doctors' className={({isActive}) => isActive ? 'text-primary' : ''}>
          <li className='py-1'>SPECIALISTS</li>
        </NavLink>
        <NavLink to='/about' className={({isActive}) => isActive ? 'text-primary' : ''}>
          <li className='py-1'>OUR STORY</li>
        </NavLink>
        <NavLink to='/contact' className={({isActive}) => isActive ? 'text-primary' : ''}>
          <li className='py-1'>CONTACT</li>
        </NavLink>
      </ul>

      <div className='flex items-center gap-4'>
        {token && userData ? (
          <div className='flex items-center gap-3 cursor-pointer group relative bg-secondary px-3 py-1.5 rounded-full border border-teal-100'>
            <img className='w-7 h-7 rounded-full object-cover' src={userData.image} alt="" />
            <img className='w-2.5 opacity-50' src={assets.dropdown_icon} alt="" />
            <div className='absolute top-0 right-0 pt-14 text-base font-medium text-gray-600 z-20 hidden group-hover:block'>
              <div className='min-w-56 bg-white shadow-2xl rounded-2xl border border-gray-100 flex flex-col overflow-hidden'>
                <p onClick={() => navigate('/my-profile')} className='px-5 py-3 hover:bg-secondary hover:text-primary transition-all'>Dashboard</p>
                <p onClick={() => navigate('/my-appointments')} className='px-5 py-3 hover:bg-secondary hover:text-primary transition-all'>My Bookings</p>
                <p onClick={logout} className='px-5 py-3 hover:bg-red-50 hover:text-red-500 transition-all border-t border-gray-50'>Sign Out</p>
              </div>
            </div>
          </div>
        ) : (
          <button onClick={() => navigate('/login')} className='bg-primary text-white px-7 py-2.5 rounded-xl font-bold hover:shadow-lg transition-all hidden md:block'>
            Get Started
          </button>
        )}
        <img onClick={() => setShowMenu(true)} className='w-6 md:hidden' src={assets.menu_icon} alt="" />

        <div className={`md:hidden ${showMenu ? 'fixed w-full' : 'h-0 w-0'} right-0 top-0 bottom-0 z-30 overflow-hidden bg-white transition-all duration-300`}>
          <div className='flex items-center justify-between px-6 py-6 border-b'>
            <div className='flex items-center gap-2'>
              <div className='bg-primary text-white w-8 h-8 flex items-center justify-center rounded-lg font-bold'>M</div>
              <span className='text-xl font-bold'>Medora</span>
            </div>
            <img onClick={() => setShowMenu(false)} src={assets.cross_icon} className='w-7' alt="" />
          </div>
          <ul className='flex flex-col items-start gap-4 mt-8 px-8 text-xl font-bold text-gray-800'>
            <NavLink onClick={() => setShowMenu(false)} to='/'><p className='hover:text-primary'>HOME</p></NavLink>
            <NavLink onClick={() => setShowMenu(false)} to='/doctors' ><p className='hover:text-primary'>SPECIALISTS</p></NavLink>
            <NavLink onClick={() => setShowMenu(false)} to='/about' ><p className='hover:text-primary'>ABOUT</p></NavLink>
            <NavLink onClick={() => setShowMenu(false)} to='/contact' ><p className='hover:text-primary'>CONTACT</p></NavLink>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Navbar