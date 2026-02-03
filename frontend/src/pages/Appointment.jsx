import React, { useContext, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import { assets } from '../assets/assets'
import RelatedDoctors from '../components/RelatedDoctors'
import axios from 'axios'
import { toast } from 'react-toastify'
import { Calendar, Clock, Award, CheckCircle, ShieldCheck } from 'lucide-react'

const Appointment = () => {
    const { docId } = useParams()
    const { doctors, currencySymbol, backendUrl, token, getDoctosData } = useContext(AppContext)
    const daysOfWeek = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']

    const [docInfo, setDocInfo] = useState(false)
    const [docSlots, setDocSlots] = useState([])
    const [slotIndex, setSlotIndex] = useState(0)
    const [slotTime, setSlotTime] = useState('')

    const navigate = useNavigate()

    const fetchDocInfo = async () => {
        const docInfo = doctors.find((doc) => doc._id === docId)
        setDocInfo(docInfo)
    }

    const getAvailableSolts = async () => {
        setDocSlots([])
        let today = new Date()

        for (let i = 0; i < 7; i++) {
            let currentDate = new Date(today)
            currentDate.setDate(today.getDate() + i)

            let endTime = new Date()
            endTime.setDate(today.getDate() + i)
            endTime.setHours(21, 0, 0, 0)

            if (today.getDate() === currentDate.getDate()) {
                currentDate.setHours(currentDate.getHours() > 10 ? currentDate.getHours() + 1 : 10)
                currentDate.setMinutes(currentDate.getMinutes() > 30 ? 30 : 0)
            } else {
                currentDate.setHours(10)
                currentDate.setMinutes(0)
            }

            let timeSlots = [];
            while (currentDate < endTime) {
                let formattedTime = currentDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                let day = currentDate.getDate()
                let month = currentDate.getMonth() + 1
                let year = currentDate.getFullYear()
                const slotDate = day + "_" + month + "_" + year
                const slotTime = formattedTime
                const isSlotAvailable = docInfo.slots_booked[slotDate] && docInfo.slots_booked[slotDate].includes(slotTime) ? false : true

                if (isSlotAvailable) {
                    timeSlots.push({
                        datetime: new Date(currentDate),
                        time: formattedTime
                    })
                }
                currentDate.setMinutes(currentDate.getMinutes() + 30);
            }
            setDocSlots(prev => ([...prev, timeSlots]))
        }
    }

    const bookAppointment = async () => {
        if (!token) {
            toast.warning('Login required to schedule an appointment')
            return navigate('/login')
        }
        if (!slotTime) return toast.info("Please select a time slot")

        const date = docSlots[slotIndex][0].datetime
        let day = date.getDate()
        let month = date.getMonth() + 1
        let year = date.getFullYear()
        const slotDate = day + "_" + month + "_" + year

        try {
            const { data } = await axios.post(backendUrl + '/api/user/book-appointment', { docId, slotDate, slotTime }, { headers: { token } })
            if (data.success) {
                toast.success("Appointment Secured Successfully!")
                getDoctosData()
                navigate('/my-appointments')
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error("Network error. Please try again.")
        }
    }
    useEffect(() => {
        if (doctors.length > 0) { fetchDocInfo() }
    }, [doctors, docId])

    useEffect(() => {
        if (docInfo) { getAvailableSolts() }
    }, [docInfo])

    return docInfo ? (
        <div className='py-6 px-4 md:px-0 max-w-6xl mx-auto'>
            
            <div className='flex flex-col lg:flex-row gap-6 items-stretch'>
                
                <div className='w-full lg:max-w-[260px] flex-shrink-0'>
                    <div className='bg-primary/5 rounded-3xl p-3 border border-primary/10 relative'>
                        <img className='bg-primary w-full rounded-2xl shadow-lg' src={docInfo.image} alt={docInfo.name} />
                        <div className='absolute -bottom-3 right-5 bg-white shadow-md px-3 py-1 rounded-xl border border-gray-100 flex items-center gap-1.5'>
                            <Award className='text-primary' size={14} />
                            <span className='text-[10px] font-bold text-gray-800'>{docInfo.experience}</span>
                        </div>
                    </div>
                </div>

                <div className='flex-1 bg-white border border-gray-100 rounded-3xl p-6 md:p-8 shadow-sm relative flex flex-col justify-center'>
                    <div className='relative z-10'>
                        <h1 className='text-2xl md:text-3xl font-bold text-gray-900 tracking-tight flex items-center gap-2'>
                            {docInfo.name} 
                            <CheckCircle className='text-primary fill-primary/10' size={20} />
                        </h1>
                        
                        <div className='flex items-center gap-2 mt-2'>
                            <p className='text-primary font-bold bg-secondary px-3 py-1 rounded-lg text-[10px] uppercase tracking-wider'>{docInfo.speciality}</p>
                            <span className='text-gray-300'>•</span>
                            <p className='text-gray-500 font-semibold text-xs'>{docInfo.degree}</p>
                        </div>

                        <div className='mt-6'>
                            <p className='text-xs font-bold text-gray-400 uppercase tracking-widest mb-2'>Bio</p>
                            <p className='text-gray-500 leading-relaxed text-sm max-w-xl font-medium'>
                                {docInfo.about}
                            </p>
                        </div>

                        <div className='mt-8 pt-6 border-t border-gray-50 flex items-center justify-between'>
                            <p className='text-2xl font-bold text-gray-900'>
                                <span className='text-xs font-medium text-gray-400 block mb-0.5 uppercase tracking-widest'>Fee</span>
                                {currencySymbol}{docInfo.fees}
                            </p>
                            <div className='flex items-center gap-2 text-[10px] font-bold text-teal-600 bg-teal-50 px-3 py-1.5 rounded-lg'>
                                <ShieldCheck size={14} /> Verified Professional
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className='mt-10 bg-gray-50/50 border border-gray-100 rounded-[2rem] p-6 md:p-10'>
                <div className='flex items-center gap-2 mb-6'>
                    <Calendar size={18} className='text-primary' />
                    <h2 className='text-lg font-bold text-gray-900 tracking-tight'>Book Appointment</h2>
                </div>
                
                <div className='flex gap-3 items-center w-full overflow-x-auto pb-4 no-scrollbar'>
                    {docSlots.length > 0 && docSlots.map((item, index) => (
                        <div 
                            onClick={() => setSlotIndex(index)} 
                            key={index} 
                            className={`flex flex-col items-center justify-center py-4 min-w-[70px] rounded-2xl cursor-pointer transition-all border 
                                ${slotIndex === index ? 'bg-primary border-primary text-white shadow-md' : 'bg-white border-gray-100 text-gray-400 hover:border-primary/20'}`}
                        >
                            <p className='text-[9px] font-bold uppercase mb-0.5'>{item[0] && daysOfWeek[item[0].datetime.getDay()]}</p>
                            <p className='text-lg font-bold'>{item[0] && item[0].datetime.getDate()}</p>
                        </div>
                    ))}
                </div>

                <div className='flex items-center gap-2 w-full overflow-x-auto mt-6 pb-2 no-scrollbar'>
                    {docSlots.length > 0 && docSlots[slotIndex].map((item, index) => (
                        <p 
                            onClick={() => setSlotTime(item.time)} 
                            key={index} 
                            className={`text-xs font-bold flex-shrink-0 px-5 py-3 rounded-xl cursor-pointer transition-all border
                                ${item.time === slotTime ? 'bg-gray-900 border-gray-900 text-white' : 'bg-white text-gray-500 border-gray-100'}`}
                        >
                            {item.time.toLowerCase()}
                        </p>
                    ))}
                </div>

                <button 
                    onClick={bookAppointment} 
                    className='w-full md:w-auto bg-primary text-white text-xs font-bold px-12 py-4 rounded-xl mt-10 shadow-lg hover:shadow-primary/20 active:scale-95 transition-all uppercase tracking-widest'
                >
                    Confirm Booking
                </button>
            </div>

            <div className='mt-16'>
                <RelatedDoctors speciality={docInfo.speciality} docId={docId} />
            </div>
        </div>
    ) : null
}

export default Appointment