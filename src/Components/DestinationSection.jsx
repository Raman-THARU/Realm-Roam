import { useEffect, useRef, useState } from 'react'
import { destinations, regions } from '../Datas/Destinations';
import DestinationCard from "./DestinationCard";
import RegionFilter from './RegionFilter';
import { ChevronLeft, ChevronRight } from 'lucide-react';

function DestinationSection() {

    const [activeRegion, setActiveRegion] = useState("All");

    const scrollRef = useRef(null);

    // Filter destinations according to selected region

    const filteredDestinations =
    activeRegion.toLowerCase() === "all"
        ? destinations
        : destinations.filter(
            (destination) => 
                destination.region?.trim().toLowerCase () === activeRegion.trim().toLowerCase ()
        );

        // Scroll Left

        const scrollLeft = () => {
            scrollRef.current?.scrollBy({
                left: -400,
                behavior: 'smooth',
            });
        };

        // Scroll Right

        const scrollRight = () => {
            scrollRef.current?.scrollBy({
                left: 400,
                behavior: 'smooth',
            });
        };

        // Reser Carousel when region changes

        useEffect(() => {
            scrollRef.current?.scrollTo({
                left: 0,
                behavior: 'smooth',
            });
        },[activeRegion]);

  return (
    <section className='min-h-screen bg-gray-100 px-4 py-10 sm:px-6 lg:px-10'>
        <div className='mx-auto max-w-7xl rounded-xl border border-gray-200 bg-white px-4 py-12 shadow-sm sm:px-18 lg:px-10'>
            
            {/* Heading */}
        <div className='mx-auto mb-8 max-w-2xl text-center'>

            <h1 className='mb-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl'>
                Discover the world
            </h1>

            <p className='mx-auto max-w-xl text-sm leading-relaxed text-gray-500 sm:text-base'>
                From hidden beaches to buzzing cities explore handpicked
                destinations around the globe, curated for every kind of traveler.
            </p>
        </div>

        {/* Region Filter */}

        <div className='mb-8'>
            <RegionFilter
                regions={regions}
                activeRegion={activeRegion}
                setActiveRegion={setActiveRegion}
            />
        </div>

            {/* Destination Carousel */}

            <div className='relative'>

                {/* Left Arrow */}
                
                <button
                    onClick={scrollLeft}
                    aria-label='Scroll left'
                    className='absolute -left-4 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-lg transition hover:bg-black hover:text-white sm:-left-5'
                    >
                        <ChevronLeft size={22}/>
                </button>

        {/* Destination Cards */}

        <div
        ref={scrollRef}
        className='flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory scrollbar-hide'>

            {filteredDestinations.length > 0 ?       (filteredDestinations.map((destination) =>(
                <div
                key={destination.id}
                className='w-[85%] shrink-0 snap-start sm:w-[48%] lg:w-[32%]'
                >
                <DestinationCard
                destination={destination}/>
                </div>
            ))
        ) : ( 
            <p className='w-full py-10 text-center text-gray-500'>
                No destinations found in this region
            </p>
        )}
        </div>  

            {/* Right Arrow */}
            <button
                onClick={scrollRight}
                aria-label='Scroll right'
                className='absolute -right-6 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-lg transition hover:bg-black hover:text-white sm:right-1'>
                    <ChevronRight size={22}/>
            </button>
        </div>

        </div>
    </section>
  );
}

export default DestinationSection;