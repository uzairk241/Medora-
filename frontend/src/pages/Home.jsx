import React from 'react'
import Header from '../components/Header'
import SpecialityMenu from '../components/SpecialityMenu'
import TopDoctors from '../components/TopDoctors'
import Banner from '../components/Banner'

const Home = () => {
  return (
    <div className='transition-all duration-500'>
      <Header />
      <div className='py-4'>
        <SpecialityMenu />
      </div>
      <div className='py-4'>
        <TopDoctors />
      </div>
      <Banner />
    </div>
  )
}

export default Home