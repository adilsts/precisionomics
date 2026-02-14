import React, { useState } from 'react'
import assets from '../assets/assets'
import Title from './Title'
import FutureMedCard from './FutureMedCard'
import { motion } from "motion/react"


const FutureMed = () => {

    const futureData = [
        {
        title: 'Personalized Healthcare',
        description: 'Treatments tailored to Pakistan’s unique genetic profile.',
        icon: assets.ads_icon
        },
         {
        title: 'Early Disease Prevention',
        description: 'Better prediction and management of common genetic diseases.',
        icon: assets.marketing_icon
        },
         {
        title: 'National Genomic Database',
        description: 'Building a local genetic data resource for research and innovation.',
        icon: assets.ads_icon
        },
         {
        title: 'Global Scientific Contribution',
        description: 'Strengthening global genomics with diverse Pakistani data.',
        icon: assets.ads_icon
        }

        
    ]
   

  return (
    <motion.div 
    
        initial='hidden'
        whileInView="visible"
        viewport={{once:true}}

        transition={{staggerChildren: 0.2}}
    id='future_med' className='relative flex flex-col items-center gap-7 
    px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white '>
        <img className='absolute -top-110 -left-70 -z-1 dark:hidden' src={assets.bgImage2} alt='' />
        <Title title='Unlocking the Future of Medicine in Pakistan ' desc='The Pakistan Genome Program is a transformative national initiative dedicated to mapping the country’s unique genetic landscape, paving the way for precision medicine, disease prevention, and scientific advancement.' />
       
        <div className='flex flex-col md:grid grid-cols-2'>
          {futureData.map((future , index)=>(    
            <FutureMedCard key={index} future={future} index={index}/>
          ))}
        </div>
    </motion.div>
  )
}

export default FutureMed
