import Image from "next/image";
import Header from "@/components/Header"
import DashboardSection from "@/components/DashboardSection";
import { tiles } from '@/lib/tileInfo'

export default function Home() {
  return (
    <div className="font-sans">
      <Header/>
<DashboardSection />
     
    </div>
  );
}
