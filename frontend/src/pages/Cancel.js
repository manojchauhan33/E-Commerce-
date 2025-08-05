import React from 'react'
import CANCELIMAGE from '../assest/cencel.gif'
import {Link} from 'react-router-dom'

const Cancel = () => {
    return (
      <div className='bg-slate-200 w-full mx-w-md mx-auto flex justify-center items-center flex-col p-4 m-2 rounded'>
         <img 
           src={CANCELIMAGE}
           width={300}
           height={200}
           className='rounded mix-blend-multiply'
         />
         <p className='text-green-500 font-bold text-2xl'>Payment Cancel</p>
         <Link to={"/cart"} className='p-2 mt-5 border-2 border-red-600 rounded font-semibold text-red-600 hover:bg-red-600 hover:text-white'>Go to cart</Link>
      </div>
    )
  }

export default Cancel