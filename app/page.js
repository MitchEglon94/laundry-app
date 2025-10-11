import Image from "next/image";
import Header from "@/components/Header"
import DashboardSection from "@/components/DashboardSection";
import { tiles } from '@/lib/tileInfo'

export default function Home() {
  return (
    <div className="font-sans bg-gray-50">
      <div className="h-full  max-w-7xl m-auto">
      <Header/>
<DashboardSection />
      </div>

     
    </div>
  );
}
