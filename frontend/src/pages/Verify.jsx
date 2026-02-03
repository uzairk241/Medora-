import axios from 'axios';
import React, { useContext, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { AppContext } from '../context/AppContext';
import { toast } from 'react-toastify';
import { ShieldCheck, Loader2 } from 'lucide-react';

const Verify = () => {

    const [searchParams] = useSearchParams()

    const success = searchParams.get("success")
    const appointmentId = searchParams.get("appointmentId")

    const { backendUrl, token } = useContext(AppContext)
    const navigate = useNavigate()

    const verifyStripe = async () => {
            try {
                const { data } = await axios.post(backendUrl + "/api/user/verifyStripe", { success, appointmentId }, { headers: { token } })

                setTimeout(() => {
                    if (data.success) {
                        toast.success("Transaction Verified Successfully")
                    } else {
                        toast.error(data.message || "Payment Verification Failed")
                    }
                    navigate("/my-appointments")
                }, 2500);

            } catch (error) {
                console.log(error)
                toast.error("Network error during verification")
                navigate("/my-appointments")
            }
        }

    useEffect(() => {
        if (token && appointmentId && success !== null) {
            verifyStripe()
        }
    }, [token])

    return (
        <div className='min-h-[80vh] flex flex-col items-center justify-center p-4'>
            
            <div className='bg-white p-10 md:p-16 rounded-[3rem] border border-gray-100 shadow-2xl shadow-gray-100 flex flex-col items-center max-w-md w-full text-center'>
                
                <div className="relative mb-8">
                    <div className='absolute inset-0 bg-primary/10 rounded-full animate-ping'></div>
                    
                    <div className='relative bg-secondary p-6 rounded-full'>
                        <ShieldCheck size={48} className='text-primary' />
                    </div>

                    {/* Miniature Spinner */}
                    <div className='absolute -bottom-2 -right-2 bg-white p-1.5 rounded-full shadow-md'>
                        <Loader2 size={20} className='text-primary animate-spin' />
                    </div>
                </div>

                <h1 className='text-2xl font-black text-gray-900 tracking-tight mb-2'>
                    Verifying <span className='text-primary'>Transaction</span>
                </h1>
                
                <p className='text-gray-500 font-medium leading-relaxed mb-8'>
                    We are securely validating your payment with Stripe. This usually takes just a few seconds.
                </p>

                <div className='w-full bg-gray-100 h-1.5 rounded-full overflow-hidden'>
                    <div className='bg-primary h-full w-1/2 rounded-full animate-[progress_2s_ease-in-out_infinite] origin-left'></div>
                </div>

                <p className='mt-6 text-[11px] font-black text-gray-400 uppercase tracking-[0.2em]'>
                    Secured by Stripe & Medora
                </p>
            </div>

            <style dangerouslySetInnerHTML={{ __html: `
                @keyframes progress {
                    0% { transform: scaleX(0); }
                    50% { transform: scaleX(1); }
                    100% { transform: scaleX(0); transform-origin: right; }
                }
            `}} />
        </div>
    )
}

export default Verify