import React from 'react'

const Card = ({data}) => {
  return (
    <div className='h-[48%] w-[45%] bg-gradient-to-t from-white/13 via-white/5 to-transparent text-white rounded-lg flex flex-col justify-center items-center text-center gap-3 p-3'>
       <span className='h-[2rem] w-[2rem] bg-orange-500 rounded-full'>A</span>
       <h2>{data.heading}</h2>
       <hr className='text-gray-400 w-[70%]'/>
       <p>{data.para}</p>
    </div>
  )
}

export default Card