import { ArrowDown } from 'lucide-react';
import React from 'react'

function Hero() {
  return (
    <main>

        {/* Main Hero */}
        
        <section
        className='relative flex min-h-screem w-full items-center justify-center overflow-hidden bg-cover bg-center bg-no-repeat px-4 py-24 sm:px-6 md:px-8 lg:px-12'
        style= {{
            backgroundImage:
            "URL('/cris-tagupa-WHDuMggGxoY-unsplash.jpg')",
        }}
        >  
            {/* Dark Overlay */}
            <div className='absolute inset-0 z-0 bg-black/30'></div>

            {/* Glass Container */}
        <div className='relative z-10 flex min-h-[75vh] w-full max-w-7xl items-center rounded-2xl border border-white/20 bg-white/[0.05] px-6 py-12 shadow-2xl backdrop-blur-[2px] sm:px-10 sm:py-14 md:px-12 lg:px-20'>
            {/* Hero Content */}
            <div className='flex w-full flex-col items-start justify-between gap-10 md:flex-row md:items-end md:gap-12'>

            {/* Left Content */}

            <div className='w-full md:w-1/2'>

                <p className='mb-5 text-xs font-medium uppercase tracking-[3px] text-white/80 sm:text-sm'>
                    Explore beyond boundaries
                </p>

                <h1 className='text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl md:text-5xl lg:text-6xl xl:text-7xl'>
                    Unforgettable
                    <br />
                    Travel Moments
                    <br />
                    by RealmRoam
                </h1>
            </div>
            
            </div>

            {/* Right Content */}

            <div className='w-full pb-12 md:w-[42%] md:pb-16 lg:pb-20'>
                <p className='max-w-lg text-base font-normal leading-relaxed text-white sm:text-lg lg:text-xl'>
                We take you beyond the ordinary, to places where culturescome alive, landscapes leave you breathless, and every moment becomes a story to tell.
                </p>
            </div>

            {/* Scroll Button */}

            {/* <a 
                href="destinations"
                aria-label='Scroll to destinations'
                className='absolute bottom-5 right-6 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white shadow-lg backdrop-blur-md transition-all duration-300 hover:translate-y-1 hover:bg-white/20 sm:bottom-7 sm:right-8 sm:h-14 sm:w-14 lg:right-12'
            >
                <ArrowDown size={30}/>

            </a> */}
        </div>
        </section>
    </main>
  )
}

export default Hero;