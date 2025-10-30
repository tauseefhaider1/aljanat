import React from 'react'
import Womencoatsmain from './Womencoatsmain'
import Womencoats from './Womencoats'
import Footer from '../../../Components/Footer'

const Coats = () => {
  return (<>
  
     <Womencoatsmain/>    
     <h2 className="text-xl font-semibold mb-4 text-center">Men's Tracksuits Collection</h2>
   <Womencoats/>
   <Footer/>
  </>

  )
}

export default Coats