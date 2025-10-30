import React from 'react'
import Watchesbanner from './Watchesbanner'
import Firstcard from './Firstcard'
import Footer from '../../../Components/Footer'
const Watches = () => {
  return (
    <>
    <Watchesbanner/>
          <h2 className="text-xl font-semibold mb-4 text-center">Men’s Coats Collection</h2>

    <Firstcard/>
    <Footer/>
    </>
  )
}

export default Watches