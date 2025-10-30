import React from 'react'
import Westernbanner from './Westernbanner'
import Secondcard from './Secondcard'
import Footer from '../../../Components/Footer'

const Western = () => {
  return (
    <>
    <Westernbanner/>
          <h2 className="text-xl font-semibold mb-4 text-center">Men’s Coats Collection</h2>

    <Secondcard/>
    <Footer/>
    </>
  )
}

export default Western