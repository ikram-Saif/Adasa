import { NavLink } from 'react-router-dom'
import { useState ,useEffect } from "react";
import logo from '../assets/logo.png'

function Navbar() {
   const [sitInfo, setSiteInfo] = useState(null);
  
    async function fetchSiteInfo(){
       try {
          const response = await fetch("/data/post.json");
          const postsData = await response.json();
          setSiteInfo(postsData.siteInfo);
          console.log(postsData.siteInfo);
        } catch {
         console.error("Failed to load site info");
        }
    }
  
    useEffect(() => {
      fetchSiteInfo();
    }, []);
  
  return (
    <>
    <div dir='rtl' className='flex justify-between items-center p-4 bg-gray-800 text-white'>
      <div className='flex items-center'>
        <img src={logo} alt="Logo" className='h-10 w-10' />
        <h1>{sitInfo?.name}</h1>
      </div>
      <div>
        <ul className='flex space-x-4 font-semibold text-gray-400'>
          <li><NavLink  className= {({ isActive }) => isActive ? "bg-orange-700 rounded-full px-4 py-2" : ""}to = "/">الرئيسية</NavLink></li>
          <li><NavLink className= {({ isActive }) => isActive ? "bg-orange-700 rounded-full px-4 py-2" : ""}to = "/blogs">المدونة</NavLink></li>
          <li><NavLink className= {({ isActive }) => isActive ? "bg-orange-700 rounded-full px-4 py-2" : ""}to = "/about">من نحن</NavLink></li>
        </ul>
        
      </div>
      <div>
        <button className='bg-orange-500 hover:bg-orange-700 text-white font-bold py-2 px-4 rounded-full'>قراءة المزيد</button>
      </div>
    </div>
    </>
  )
}

export default Navbar