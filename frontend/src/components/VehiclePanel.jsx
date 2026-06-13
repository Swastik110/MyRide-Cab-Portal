import React from 'react'

import Car from '../assets/Car.png'
import Moto from '../assets/Moto.png'
import Auto from '../assets/Auto.png'

const VehiclePanel = (props) => {
    return (
        <div>
            <h5 className='p-1 text-center w-[93%] absolute top-0' onClick={() => {
                props.setVehiclePanel(false)
            }}><i className="text-3xl text-gray-200 ri-arrow-down-wide-line"></i></h5>
            <h3 className='text-2xl font-semibold mb-5'>Choose a Vehicle</h3>
            <div onClick={() => {
                props.setConfirmRidePanel(true)
                props.selectVehicle('car')
            }} className='flex border-2 hover:border-black mb-3 rounded-2xl w-full p-4 items-center justify-between cursor-pointer transition-all bg-white'>
                <img
                   className='h-16 w-24 object-contain'
                   src={Car}
                   alt="UberGo"
                />
                <div className='flex-1 ml-4'>
                    <h4 className='font-medium text-base'>Sedan <span><i className="ri-user-3-fill"></i>4</span></h4>
                    <h5 className='font-medium text-sm'>2 mins away </h5>
                    <p className='font-normal text-xs text-gray-600'>Affordable, compact rides</p>
                </div>
                <h2 className='text-2xl font-bold text-black'>₹{props.fare.car}</h2>
            </div>
            <div onClick={() => {
                props.setConfirmRidePanel(true)
                props.selectVehicle('moto')
            }} className='flex border-2 hover:border-black mb-3 rounded-2xl w-full p-4 items-center justify-between cursor-pointer transition-all bg-white'>
                <img
                   className='h-16 w-24 object-contain'
                   src={Moto}
                   alt="Moto"
                />
                <div className='flex-1 ml-4'>
                    <h4 className='font-medium text-base'>Moto <span><i className="ri-user-3-fill"></i>1</span></h4>
                    <h5 className='font-medium text-sm'>3 mins away </h5>
                    <p className='font-normal text-xs text-gray-600'>Affordable motorcycle rides</p>
                </div>
                <h2 className='text-2xl font-bold text-black'>₹{props.fare.moto}</h2>
            </div>
            <div onClick={() => {
                props.setConfirmRidePanel(true)
                props.selectVehicle('auto')
            }} className='flex border-2 hover:border-black mb-3 rounded-2xl w-full p-4 items-center justify-between cursor-pointer transition-all bg-white'>
                <img
                   className='h-16 w-24 object-contain'
                   src={Auto}
                   alt="UberAuto"
                />
                <div className='flex-1 ml-4'>
                    <h4 className='font-medium text-base'>Auto <span><i className="ri-user-3-fill"></i>3</span></h4>
                    <h5 className='font-medium text-sm'>3 mins away </h5>
                    <p className='font-normal text-xs text-gray-600'>Affordable Auto rides</p>
                </div>
                <h2 className='text-2xl font-bold text-black'>₹{props.fare.auto}</h2>
            </div>
        </div>
    )
}

export default VehiclePanel