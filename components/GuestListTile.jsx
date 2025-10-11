import React from 'react'
import { guestList } from '@/lib/guestList'

const GuestListTile = ({styles}) => {
  return (
       <div className={styles}>
               <div className="absolute inset-0 rounded-lg bg-white drop-shadow-lg" />
               <div className="relative flex h-full flex-col overflow-hidden ">
              
               
                 <div  className="lg:p-10 lg:pt-4 flex flex-col gap-4 p-4">
                   <h3 className="text-sm/4 font-semibold text-cyan-600 ">Guest List - Onboard</h3>
                
   

                {guestList.map((guest) => 

                    <div className='flex drop-shadow-lg bg-white p-4 gap-4 rounded-b-md justify-between items-center font-semibold text-sm'>
                        <div className='flex gap-4'>
                        <p className='flex-1 text-start text-nowrap'>{guest.name}</p>
                        <p className='flex-1 text-start text-nowrap'>{guest.cabin}</p>
                        <p className='flex-1 text-start text-nowrap'>{guest.status}</p>
</div>
                         <div className='p-1 px-2 bg-cyan-600 text-white rounded-md '>more</div>
                    </div>
                )}
                 
               
   
                 </div>
               </div>
              
             </div>
  )
}

export default GuestListTile
