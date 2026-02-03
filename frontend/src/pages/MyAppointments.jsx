import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import { Calendar, Clock, MapPin, CheckCircle2, XCircle, CreditCard } from 'lucide-react'

const MyAppointments = () => {
    const { backendUrl, token } = useContext(AppContext)
    const [appointments, setAppointments] = useState([])

    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    const slotDateFormat = (slotDate) => {
        const dateArray = slotDate.split('_')
        return dateArray[0] + " " + months[Number(dateArray[1])] + " " + dateArray[2]
    }

    const getUserAppointments = async () => {
        try {
            const { data } = await axios.get(backendUrl + '/api/user/appointments', { headers: { token } })
            setAppointments(data.appointments.reverse())
        } catch (error) {
            toast.error("Could not fetch appointments")
        }
    }

    const cancelAppointment = async (appointmentId) => {
        try {
            const { data } = await axios.post(backendUrl + '/api/user/cancel-appointment', { appointmentId }, { headers: { token } })
            if (data.success) {
                toast.success("Appointment Cancelled")
                getUserAppointments()
            }
        } catch (error) {
            toast.error("Error cancelling appointment")
        }
    }

    const appointmentStripe = async (appointmentId) => {
        try {
            const { data } = await axios.post(backendUrl + '/api/user/payment-stripe', { appointmentId }, { headers: { token } })
            if (data.success) {
                const { session_url } = data
                window.location.replace(session_url) 
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error("Stripe integration error")
        }
    }

    useEffect(() => {
        if (token) { getUserAppointments() }
    }, [token])

    return (
        <div className='pb-20 max-w-6xl mx-auto px-4 sm:px-6'>
            <div className='mt-8 md:mt-12 mb-8'>
                <h1 className='text-2xl md:text-3xl font-black text-gray-900'>My <span className='text-primary'>Appointments</span></h1>
                <p className='text-gray-500 text-xs md:text-sm font-medium mt-1'>Securely pay and manage your consultations</p>
            </div>
            
            <div className='grid grid-cols-1 gap-6'>
                {appointments.map((item, index) => (
                    <div key={index} className='bg-white rounded-[2rem] md:rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-md transition-all overflow-hidden'>
                        <div className='flex flex-col md:flex-row p-5 md:p-8 gap-6 md:gap-8'>
                            
                            <div className='relative w-full md:w-40 lg:w-48 h-56 md:h-48 flex-shrink-0'>
                                <img className='w-full h-full object-cover rounded-2xl md:rounded-[1.5rem] bg-secondary' src={item.docData.image} alt="" />
                                {(item.cancelled || item.isCompleted) && (
                                    <div className={`absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest backdrop-blur-md shadow-sm border ${item.cancelled ? 'bg-red-50/90 text-red-500 border-red-100' : 'bg-green-50/90 text-green-500 border-green-100'}`}>
                                        {item.cancelled ? 'Cancelled' : 'Completed'}
                                    </div>
                                )}
                            </div>

                            <div className='flex-1 space-y-4'>
                                <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-2'>
                                    <div>
                                        <h2 className='text-xl md:text-2xl font-black text-gray-900 leading-none'>{item.docData.name}</h2>
                                        <p className='text-primary text-xs font-bold uppercase tracking-wider mt-1'>{item.docData.speciality}</p>
                                    </div>
                                    {item.payment && !item.isCompleted && !item.cancelled && (
                                        <span className='w-fit bg-teal-50 text-teal-600 px-3 py-1 rounded-lg text-[10px] font-black uppercase border border-teal-100 flex items-center gap-1'>
                                            <CheckCircle2 size={12}/> Paid
                                        </span>
                                    )}
                                </div>

                                <div className='grid grid-cols-1 sm:grid-cols-2 gap-3 bg-gray-50/50 p-4 rounded-2xl border border-gray-50'>
                                    <div className='flex items-center gap-2 text-gray-600'>
                                        <Calendar size={16} className='text-primary'/>
                                        <span className='text-xs font-bold'>{slotDateFormat(item.slotDate)}</span>
                                    </div>
                                    <div className='flex items-center gap-2 text-gray-600'>
                                        <Clock size={16} className='text-primary'/>
                                        <span className='text-xs font-bold'>{item.slotTime}</span>
                                    </div>
                                    <div className='flex items-start gap-2 text-gray-500 sm:col-span-2 mt-1'>
                                        <MapPin size={16} className='text-gray-400 shrink-0'/>
                                        <p className='text-[11px] font-medium leading-tight'>{item.docData.address.line1}, {item.docData.address.line2}</p>
                                    </div>
                                </div>
                            </div>

                            <div className='flex flex-col justify-center gap-2 w-full md:w-48 lg:w-56'>
                                {!item.cancelled && !item.payment && !item.isCompleted && (
                                    <button 
                                        onClick={() => appointmentStripe(item._id)} 
                                        className='w-full flex items-center justify-center gap-2 bg-gray-900 text-white py-4 rounded-xl font-bold text-[10px] tracking-widest hover:bg-primary transition-all shadow-lg active:scale-95'
                                    >
                                        <CreditCard size={14}/> PAY WITH STRIPE
                                    </button>
                                )}

                                {!item.cancelled && !item.isCompleted && (
                                    <button onClick={() => cancelAppointment(item._id)} className='w-full text-gray-400 hover:text-red-500 font-bold text-[10px] uppercase tracking-widest py-2 transition-colors'>
                                        Cancel Booking
                                    </button>
                                )}

                                {item.cancelled && !item.isCompleted && (
                                    <div className='w-full py-4 bg-red-50 text-red-400 rounded-xl text-center font-black text-[10px] uppercase tracking-widest border border-red-100'>
                                        Appointment Revoked
                                    </div>
                                )}
                                
                                {item.isCompleted && (
                                    <div className='w-full py-4 bg-green-50 text-green-600 rounded-xl text-center font-black text-[10px] uppercase tracking-widest border border-green-100'>
                                        Visit Completed
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default MyAppointments