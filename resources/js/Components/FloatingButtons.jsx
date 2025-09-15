import React, { useEffect, useState } from "react";
import { FaWhatsapp, FaPhoneAlt } from "react-icons/fa";
import { usePage } from "@inertiajs/react";

export default function FloatingButtons() {
  const [media,setmedia]=useState([]);
const { app_url } = usePage().props;
  const showAllmedia= async ()=> {
    try{
      const response =await axios.get(`${app_url}/api/media`);
      setmedia(response.data.media);
    }catch(error){
      console.log(error);
    }
  }
  useEffect(()=>{
    showAllmedia();
  },[]);
  return (
    <div className="fixed bottom-6 right-6 flex flex-col space-y-3 z-50">

      <a
        href={`${media.wathsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-12 h-12 rounded-full bg-green-500 shadow-lg hover:bg-green-600 transition-colors duration-300"
      >
        <FaWhatsapp className="text-white text-2xl" />
      </a>


      <a
        href={`${media.phone}`}
        className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-500 shadow-lg hover:bg-blue-600 transition-colors duration-300"
      >
        <FaPhoneAlt className="text-white text-xl" />
      </a>
    </div>
  );
}
