import React from 'react'

const HeroCard = ({ icon, title }) => {
  return (
    <div className="card flex flex-col items-center gap-2 py-8 p-4 rounded-full shadow-md w-[220px] h-[220px] max-w-sm aspect-square">
      {icon}
      <span className='text-2xl text-center font-bold leading-tight'>{title}</span>
    </div>
  )
}

export default HeroCard
