import React from 'react'
import SAccordion from '../Designing/SAccordion'
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import YouTubeIcon from '@mui/icons-material/YouTube';
import { FaTiktok } from "react-icons/fa";

import img3 from '../assets/img3.webp'
const Footer = () => {
    
  return (
<>
<div className="flex p-2 justify-between items-center">
    <div className="">
        <img src={img3} className='size-[125px] inset-0' alt="" />
    </div>
    <div className="w-[680px] ">
        <SAccordion className="" />
    </div>
</div>
<div className="flex p-2 justify-between">
    <div className="l">
        <p className='text-gray-400 '>© 2025 Al Janat | Complete Family E-Store, Powered by Shopify</p>
    </div>
    <div className="r flex justify-center items-center gap-2 text-2xl text-gray-400">
        <FacebookIcon/>
        < InstagramIcon/>
        < YouTubeIcon/>
        <FaTiktok />

        </div>
</div>
</>
)
}

export default Footer