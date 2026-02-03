import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import { assets } from '../assets/assets'
import { User, Mail, Phone, MapPin, Calendar, Camera, Save, Edit3 } from 'lucide-react'

const MyProfile = () => {

    const [isEdit, setIsEdit] = useState(false)
    const [image, setImage] = useState(false)
    const { token, backendUrl, userData, setUserData, loadUserProfileData } = useContext(AppContext)

    const updateUserProfileData = async () => {
        try {
            const formData = new FormData();
            formData.append('name', userData.name)
            formData.append('phone', userData.phone)
            formData.append('address', JSON.stringify(userData.address))
            formData.append('gender', userData.gender)
            formData.append('dob', userData.dob)

            image && formData.append('image', image)

            const { data } = await axios.post(backendUrl + '/api/user/update-profile', formData, { headers: { token } })

            if (data.success) {
                toast.success("Profile Updated Successfully")
                await loadUserProfileData()
                setIsEdit(false)
                setImage(false)
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            console.log(error)
            toast.error("Failed to update profile")
        }
    }

    return userData ? (
        <div className='max-w-5xl mx-auto py-10 px-4 md:px-0'>
            
            <div className='mb-8'>
                <h1 className='text-2xl font-black text-gray-900 tracking-tight'>Account <span className='text-primary'>Settings</span></h1>
                <p className='text-gray-500 text-sm'>Manage your personal information and preferences.</p>
            </div>

            <div className='flex flex-col lg:flex-row gap-10 items-start'>
                
                <div className='w-full lg:w-1/3 bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm flex flex-col items-center text-center'>
                    <div className='relative group mb-4'>
                        {isEdit ? (
                            <label htmlFor='image' className='cursor-pointer'>
                                <div className='relative'>
                                    <img className='w-40 h-40 rounded-[2rem] object-cover opacity-70 border-4 border-primary/20 transition-all' src={image ? URL.createObjectURL(image) : userData.image} alt="" />
                                    <div className='absolute inset-0 flex items-center justify-center'>
                                        <Camera className='text-primary' size={32} />
                                    </div>
                                </div>
                                <input onChange={(e) => setImage(e.target.files[0])} type="file" id="image" hidden />
                            </label>
                        ) : (
                            <img className='w-40 h-40 rounded-[2rem] object-cover border-4 border-secondary shadow-md' src={userData.image} alt="" />
                        )}
                    </div>
                    
                    {isEdit ? (
                        <input className='bg-gray-50 text-xl font-bold border-b-2 border-primary outline-none w-full text-center py-1' type="text" onChange={(e) => setUserData(prev => ({ ...prev, name: e.target.value }))} value={userData.name} />
                    ) : (
                        <h2 className='text-2xl font-black text-gray-900'>{userData.name}</h2>
                    )}
                    <p className='text-primary text-xs font-black uppercase tracking-widest mt-2 px-4 py-1.5 bg-secondary rounded-full inline-block'>Patient Account</p>
                    
                    <div className='mt-8 w-full'>
                        {isEdit ? (
                            <button onClick={updateUserProfileData} className='w-full flex items-center justify-center gap-2 bg-primary text-white py-4 rounded-2xl font-bold shadow-lg shadow-primary/20 hover:-translate-y-1 transition-all'>
                                <Save size={18}/> Save Changes
                            </button>
                        ) : (
                            <button onClick={() => setIsEdit(true)} className='w-full flex items-center justify-center gap-2 border-2 border-primary text-primary py-4 rounded-2xl font-bold hover:bg-primary hover:text-white transition-all'>
                                <Edit3 size={18}/> Edit Profile
                            </button>
                        )}
                        {isEdit && <button onClick={() => setIsEdit(false)} className='w-full mt-3 text-gray-400 font-bold text-sm hover:underline'>Cancel</button>}
                    </div>
                </div>

                <div className='flex-1 w-full grid grid-cols-1 md:grid-cols-2 gap-6'>
                    
                    <div className='bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm md:col-span-2'>
                        <p className='text-[10px] font-black text-gray-400 uppercase tracking-widest mb-6 flex items-center gap-2'>
                            <Phone size={14} /> Contact Information
                        </p>
                        <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
                            <div className='space-y-1'>
                                <p className='text-xs font-bold text-gray-400'>Email Address</p>
                                <p className='text-gray-900 font-bold flex items-center gap-2'><Mail size={16} className='text-primary'/> {userData.email}</p>
                            </div>
                            <div className='space-y-1'>
                                <p className='text-xs font-bold text-gray-400'>Phone Number</p>
                                {isEdit ? (
                                    <input className='bg-gray-50 p-3 rounded-xl border border-gray-200 w-full font-bold' type="text" onChange={(e) => setUserData(prev => ({ ...prev, phone: e.target.value }))} value={userData.phone} />
                                ) : (
                                    <p className='text-gray-900 font-bold flex items-center gap-2'><Phone size={16} className='text-primary'/> {userData.phone}</p>
                                )}
                            </div>
                            <div className='md:col-span-2 space-y-2'>
                                <p className='text-xs font-bold text-gray-400'>Home Address</p>
                                {isEdit ? (
                                    <div className='flex flex-col gap-2'>
                                        <input className='bg-gray-50 p-3 rounded-xl border border-gray-200 font-bold' type="text" onChange={(e) => setUserData(prev => ({ ...prev, address: { ...prev.address, line1: e.target.value } }))} value={userData.address.line1} placeholder="Street line 1"/>
                                        <input className='bg-gray-50 p-3 rounded-xl border border-gray-200 font-bold' type="text" onChange={(e) => setUserData(prev => ({ ...prev, address: { ...prev.address, line2: e.target.value } }))} value={userData.address.line2} placeholder="Street line 2" />
                                    </div>
                                ) : (
                                    <p className='text-gray-700 font-medium leading-relaxed flex items-start gap-2 italic'>
                                        <MapPin size={16} className='text-primary mt-1 flex-shrink-0'/> 
                                        {userData.address.line1}, {userData.address.line2}
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className='bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm md:col-span-2'>
                        <p className='text-[10px] font-black text-gray-400 uppercase tracking-widest mb-6 flex items-center gap-2'>
                            <User size={14} /> Personal Details
                        </p>
                        <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
                            <div className='space-y-1'>
                                <p className='text-xs font-bold text-gray-400'>Gender</p>
                                {isEdit ? (
                                    <select className='w-full bg-gray-50 p-3 rounded-xl border border-gray-200 font-bold' onChange={(e) => setUserData(prev => ({ ...prev, gender: e.target.value }))} value={userData.gender} >
                                        <option value="Not Selected">Not Selected</option>
                                        <option value="Male">Male</option>
                                        <option value="Female">Female</option>
                                    </select>
                                ) : (
                                    <p className='text-gray-900 font-bold'>{userData.gender}</p>
                                )}
                            </div>
                            <div className='space-y-1'>
                                <p className='text-xs font-bold text-gray-400'>Birthday</p>
                                {isEdit ? (
                                    <input className='w-full bg-gray-50 p-3 rounded-xl border border-gray-200 font-bold' type='date' onChange={(e) => setUserData(prev => ({ ...prev, dob: e.target.value }))} value={userData.dob} />
                                ) : (
                                    <p className='text-gray-900 font-bold flex items-center gap-2'><Calendar size={16} className='text-primary'/> {userData.dob}</p>
                                )}
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    ) : null
}

export default MyProfile