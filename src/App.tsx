import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import Background from "./components/Background";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Expertise from "./components/Expertise";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Journey from "./components/Journey";
import Testimonials from "./components/Testimonials";
import Pricing from "./components/Pricing";
import FAQ from "./components/FAQ";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import AdminPanel from "./components/AdminPanel";
export default function App() {
 const [admin,setAdmin]=useState(()=>window.location.pathname.replace(/\/$/,"")==="/admin");
 useEffect(()=>{const f=()=>setAdmin(window.location.pathname.replace(/\/$/,"")==="/admin"); window.addEventListener("popstate",f); return()=>window.removeEventListener("popstate",f)},[]);
 return <div className="relative min-h-screen overflow-x-hidden"><Background/>{admin?<AdminPanel/>:<><Navbar/><main><Hero/><Expertise/><Projects/><Skills/><Journey/><Testimonials/><Pricing/><FAQ/><CTA/></main><Footer/><button aria-label="بازگشت به بالا" onClick={()=>window.scrollTo({top:0,behavior:"smooth"})} className="fixed bottom-6 left-6 grid h-12 w-12 place-items-center rounded-full bg-brand-500 text-white"><ArrowUp className="h-5 w-5"/></button></>}</div>;
}
