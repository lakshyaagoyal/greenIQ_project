import React from 'react'
import Demo from '../../assets/demo.jpg'
import { Link } from 'react-router-dom'

const Container = ({palette,text}) => {
  return (
    <div className={`primary-container flex flex-row flex-wrap items-center justify-between ${palette || 'bg-white dark:bg-dark-card'} ${text || 'text-gray-900 dark:text-dark-text'} transition-colors duration-200`}>
                
                <div className='md:w-full lg:w-2/5 text-left my-5'>
                    <h1 className='md:text-5xl text-3xl font-merri'>Find your School Everywhere</h1>
                    <p className='leading-7 my-5 font-comf'>GreenIQ as a platform aims to provide users with seamless learning experience. Our goal is to make quality education and proper information accessible to one and all. Take a step forward to transform your educational journey with us.</p>
                    <Link to="/register" className='primary-btn inline-block text-center'>GET STARTED</Link>
                </div>
                <div className='lg:w-[500px] md:w-full my-5 overflow-hidden rounded-xl shadow-lg'>
                    <img src={Demo} alt="Education demo" className='rounded-lg w-full h-full object-cover' />
                </div>
    </div>
  )
}

export default Container