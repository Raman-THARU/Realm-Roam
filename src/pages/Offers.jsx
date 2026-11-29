import React from 'react'
import { HiOutlineArrowRight, HiOutlineClock, HiOutlineGift, HiOutlineTag } from 'react-icons/hi';
import { Link } from 'react-router-dom';
import Navbar from '../Components/Navbar';

const offersData = [
{
    id: 1,
    name: "Rome, Italy",
    region: "Europe",
    discount: "25% OFF",
    price: "$974",
    oldPrice: "$1,299",
    description:
    "Explore the timeless beauty of Rome, where ancient history, iconic architecture, and vibrant city life come together.",
    image: 
    "Europe/Italy/Rome.jpg",
    expiry: "Special seasonal deal"
},
{
    id: 2,
    name: "Henningsvær, Norway",
    region: "Europe",
    discount: "20% OFF",
    price: "$719",
    oldPrice: "$899",
    description:
    "Experience the peaceful beauty of Norway, with crystal-clear waters, scenic rocky islands, and breathtaking mountain views.",
    image: 
    "/Europe/Norway/Henningsvær, Norway.jpg",
    expiry: "Special seasonal deal"
},
{
    id: 3,
    name: "Bali, Indonesia",
    region: "Asia",
    discount: "30% OFF",
    price: "$419",
    oldPrice: "$599",
    description:
    "Discover the spiritual beauty of Bali, featuring the iconic split temple gates, intricate traditional architecture, and a peaceful cultural atmosphere.",
    image:
    "/Asia/Indonesia/Temple Of Lempuyang Luhur,Indonesia.jpg",
    expiry: "Special seasonal deal"
},
{
    id: 4,
    name: "Sydney, Australia",
    region: "Oceania",
    discount: "15% OFF",
    price: "$1,274",
    oldPrice: "$1,499",
    description:
    "An iconic waterfront landmark glowing beautifully against the night skyline.",
    image:
    "/Oceana/Australia/Opera House.jpg",
    expiry: "Special seasonal deal"
},
{
    id: 5,
    name: "Marigot Bay, Saint Lucia",
    region: "Caribbean",
    discount: "20% OFF",
    price: "$879",
    oldPrice: "$1,099",
    description:
    "A stunning tropical bay surrounded by lush hills, swaying palms, turquoise waters, and colorful boats.",
    image:
    "/Caribbean/Saint-Lucia/Marigot Bay, Saint Lucia.jpg",
    expiry: "Special seasonal deal"
},
{
    id: 6,
    name: "Tel Aviv-Yafo, Israel",
    region: "Middle East",
    discount: "25% OFF",
    price: "$562",
    oldPrice: "$749",
    description:
    "Stunning coastal cityscape of Old Jaffa and Tel Aviv at sunset.",
    image:
    "/Middle-East/Israel/Nemal Yafo St 10, Tel Aviv-Yafo, Israel.jpg",
    expiry: "Special seasonal deal"
}
];

function Offers() {
    return (
    <>
    <Navbar/>

    <main className='min-h-screen bg-gray-50 pt-28'>

        {/* Offers Hero */}

        <section className='relative flex min-h-[420px] items-center justify-center overflow-hidden'>

            <img 
            src="/angel-silva-5u2pvXp2dGc-unsplash.jpg" 
            alt="" 
            className='absolute inset-0 h-full w-full object-cover blur-sm'/>

            <div className='absolute inset-0bg-black/60'/>

            <div className='relative z-10 max-w-3px px-5 text-center text-white'>

                <div className='mb-6 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-2 backdrop-blur-md'>
                <HiOutlineGift className='text-xl'/>
                <span className='text-sm font-medium'>
                    Exclusive Travel Deals
                </span>
                </div>

                <h1 className='text-4xl font-extraboldsm:text-6xl'>
                Explore More,
                <span className='block text-teal-300'>
                    Spend Less.
                </span>
                </h1>

                <p className='mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg'>
                Your next adventure is waiting. Discover amazing travel
                deals and special savings on unforgettable journeys.
                </p>

                <a href="#special-offers"
                className='mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-3 font-semibold text-gray-900 transition hover:scale-105'>
                    Explore Offers
                    <HiOutlineArrowRight/>
                </a>

            </div>
        </section>

        {/* Offer Introduction */}
        
        <section className='mx-auto max-w-7xl px-5 pt-20 text-center sm:px-8'>

            <p className='font-semibold uppercase tracking-widest text-teal-600'>
            Travel More For Less
            </p>

            <h2 className='mt-3 text-3xl font-bold text-gray-900 sm:text-5xl'>
                Special Offers & Deals
            </h2>

            <p className='mx-auto mt-4 max-w-2xl text-gray-500'>
            Find your favorite destinations at amazing prices.
            Enjoy special savings on selected travel experiences.
            </p>
        </section>

        {/* Offer Cards */}
        
        <section
            id="special-offers"
            className='mx-auto max-w-7xl px-5 py-14 sm:px-8'>
                <div className='grid gap-8 sm:grid-cols-2 lg:grid-cols-3'>
                    {offersData.map((Offers) => (
                        <div
                            key={Offers.id}
                            className='group overflow-hidden rounded-2xl bg-white shadow-md transition duration-500 hover:-translate-y-2 hover:shadow-xl'>
                            
                            {/* Offer Image */}

                            <div className='relative h-64 overflow-hidden'>

                            <img 
                            src={Offers.image} 
                            alt={Offers.name}
                            className='h-full w-full object-cover transition duration-700 group-hover:scale-110' />
                            <div className='absolute inset-0 bg-gradient-to-t from-black/50 to-transparent'/>

                            <span className='absolute left-4 top-4 rounded-full bg-red-500 px-4 py-2 text-sm font-bold text-white shadow-lg'>
                            {Offers.discount}
                            </span>

                            <span className='absolute bottom-4 left-4 flex items-center gap-2 text-sm font-medium text-white'>
                            <HiOutlineTag/>
                            {Offers.location}
                            </span>
                            </div>

                            {/* Offer Content */}
                            <div className='p-6'>

                                <h3 className='text-xl font-bold text-gray-900'>
                                    {Offers.name}
                                </h3>

                                <p className='mt-3 min-h-[60px] text-sm leading-6 text-gray-500'>
                                {Offers.description}
                                </p>

                                <div className='mt-5 flex items-center gap-2 text-sm text-teal-600'>
                                <HiOutlineClock/>
                                {Offers.expiry}
                                </div>

                                <div className='mt-5 flex items-center justify-between border-t border-gray-100 pt-5'>

                                <div>
                                    <p className='text-xs text-gray-400'>
                                    Special Price
                                    </p>

                                    <div className='flex items-center gap-2'>
                                    <span className='text-2xl font-bold text-gray-900'>
                                    {Offers.price}
                                    </span>

                                    <span className='text-sm text-gray-400 line-through'>
                                    {Offers.oldPrice}
                                    </span>
                                </div>
                            </div>

                            <Link
                                to="/contact"
                                className='rounded-full bg-gray-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-600'
                                >
                                Grab Deal
                            </Link>

                        </div>
                    </div>
                </div>
            ))}

        </div>
    </section>

    {/* Bottom Offer Banner */}

    <section className='mx-5 mb-16 overflow-hidden rounded-3xl bg-teal-700 px-6 py-14 text-center text-white sm:mx-8'>
        <HiOutlineGift className='mx-auto text-5xl'/>
        
        <h2 className='mt-5 text-3xl font-bold sm:text-4xl'>
            Your Next Adventure Starts Here!
        </h2>

        <p className='mx-auto mt-4 max-w-xl text-teal-50'>
            Contact our travel team to find the right package and make your dream holiday a reality.
        </p>

        <Link
            to="/contact"
            className='mt-7 inline-block rounded-full bg-white px-8 py-3 font-semibold text-gray-900 transition hover:bg-gray-100'>
                Contact Us
        </Link>
    </section>
</main>
</>
);
}

export default Offers;