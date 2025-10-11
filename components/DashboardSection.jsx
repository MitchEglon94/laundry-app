
import React from 'react'
import DashboardTile from './DashboardTile'
import { permanentTiles } from '@/lib/tileInfo'
import GuestListTile from './GuestListTile'
import LaundryListTile from './LaundryListTile'
const DashboardSection = () => {
    console.log(permanentTiles)


   return (
    <div className=" ">
      <div className=" px-6 lg:px-8">
        <h2 className="text-base/7 font-semibold text-indigo-600 ">Dashboard</h2>
        <p className="mt-2 max-w-lg text-2xl font-semibold tracking-tight text-pretty text-gray-950 sm:text-2xl ">
          Section displaying Active laundry, onboard guests, cabin assignment of active laundry
        </p>
        <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-16 lg:grid-cols-6 lg:grid-rows-2">
            <LaundryListTile styles = {"relative lg:col-span-3"}/>
            <GuestListTile styles = {"relative lg:col-span-3"}/>
       
     
        </div>
      </div>
    </div>
  )
}

export default DashboardSection
