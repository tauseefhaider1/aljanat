import React from 'react'
import EthnicBanner from '../../Men/Ethnic/EthnicBanner'
import Firstcard from './Firstcard'
import Footer from '../../../Components/Footer'

const Ethnic = () => {
  return (
    <>
    <EthnicBanner/>
              <h2 className="text-xl font-semibold mb-4 text-center">Men’s Coats Collection</h2>

    <Firstcard/>
    <Footer/>
    </>
  )
}

export default Ethnic