import React, { useEffect } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import SUCCESSIMAGE from '../assest/success.gif'
import SummaryApi from '../common' 

const Success = () => {
  const [searchParams] = useSearchParams()
  const sessionId = searchParams.get('session_id')

  useEffect(() => {
    const saveOrder = async () => {
      try {
        const res = await fetch(SummaryApi.verifyPayment.url, {
          method: SummaryApi.verifyPayment.method,
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ sessionId })
        })

        const data = await res.json()
        console.log("Order Saved Response:", data)

      } catch (error) {
        console.error("Order Save Error:", error)
      }
    }

    if (sessionId) {
      saveOrder()
    }
  }, [sessionId])

  return (
    <div className='bg-slate-200 w-full mx-w-md mx-auto flex justify-center items-center flex-col p-2 m-2 rounded'>
      <img 
        src={SUCCESSIMAGE}
        width={320}
        height={280}
        className='rounded mix-blend-multiply'
      />
      <p className='text-green-500 font-bold text-2xl'>Payment Successfully</p>
      <Link 
        to={"/order"} 
        className='p-2 mt-5 border-2 border-green-600 rounded font-semibold text-green-600 hover:bg-green-600 hover:text-white'
      >
        See Orders
      </Link>
    </div>
  )
}

export default Success
