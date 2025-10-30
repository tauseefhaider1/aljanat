import React from 'react'
import EthnicBanner from '../../Men/Ethnic/EthnicBanner'
import Womencard from './Womencard'
import Footer from '../../../Components/Footer'

const Ethnic = () => {
  return (
    <>
    <EthnicBanner/>
         <h2 className="text-xl font-semibold mb-4 text-center">Men's Tracksuits Collection</h2>
         <Womencard/>
         {/* <Footer/> */}
    </>
  )
}

export default Ethnic