import React from 'react'
import Tile from './Tile'

const Hero = () => {
  return (
    <div>
         <div>
            <h1 className='text-3xl font-bold text-center mt-10'>Loan Calculator</h1>
            <p className='text-center mt-4'>Calculate your loan EMI, interest, and total payment</p>
            <div className='flex justify-center mt-6'>
                <Tile title={"Car Loan"}/>
                <Tile title={"Home Loan"}/>
                <Tile title={"Personal Loan"}/>
                </div>
         </div>
    </div>
  )
}

export default Hero
