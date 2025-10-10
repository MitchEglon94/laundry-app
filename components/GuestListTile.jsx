import React from 'react'
import { guestList } from '@/lib/guestList'

const GuestListTile = ({styles}) => {
  return (
       <div className={styles}>
               <div className="absolute inset-0 rounded-lg bg-white max-lg:rounded-t-4xl lg:rounded-tl-4xl dark:bg-gray-800" />
               <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(var(--radius-lg)+1px)] max-lg:rounded-t-[calc(2rem+1px)] lg:rounded-tl-[calc(2rem+1px)]">
              
               
                 <div className="p-10 pt-4">
                   <h3 className="text-sm/4 font-semibold text-indigo-600 dark:text-indigo-400">Guest List</h3>
                  {guestList.map((guest) => 
                    <div className='text-white flex gap-4 justify-between'>
                        <h3>{guest.name}</h3>
                        <p>{guest.cabin}</p>
                        <p>{guest.status}</p>
                    </div>
                )}
   
                 
               
   
                 </div>
               </div>
               <div className="pointer-events-none absolute inset-0 rounded-lg shadow-sm outline outline-black/5 max-lg:rounded-t-4xl lg:rounded-tl-4xl dark:outline-white/15" />
             </div>
  )
}

export default GuestListTile
