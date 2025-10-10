import React from 'react'
import { garmentList } from '@/lib/garmentList'

const LaundryListTile = ({styles}) => {
  return (
     <div className={styles}>
               <div className="absolute inset-0 rounded-lg bg-white max-lg:rounded-t-4xl lg:rounded-tl-4xl dark:bg-gray-800" />
               <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(var(--radius-lg)+1px)] max-lg:rounded-t-[calc(2rem+1px)] lg:rounded-tl-[calc(2rem+1px)]">
              
               
                 <div className="p-10 pt-4">
                   <h3 className="text-sm/4 font-semibold text-indigo-600 dark:text-indigo-400">Active</h3>
                   <p className="mt-2 text-lg font-medium tracking-tight text-gray-950 dark:text-white">
                     
                    
                   </p>
   
                 
               
   
                   {garmentList.map((item) => 
                   <div className='text-white flex gap-4 '>
                    <p>{item.name}</p>
                    <p> {item.owner}</p>
                   
                    </div>
                 
                   )}
                 </div>
               </div>
               <div className="pointer-events-none absolute inset-0 rounded-lg shadow-sm outline outline-black/5 max-lg:rounded-t-4xl lg:rounded-tl-4xl dark:outline-white/15" />
             </div>
  )
}

export default LaundryListTile
