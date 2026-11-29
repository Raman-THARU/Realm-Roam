import Navbar from '../Components/Navbar'
import { Link } from 'react-router-dom'
import { 
    HiOutlineArrowRight, 
    HiOutlineCheckCircle, 
    HiOutlineGlobeAlt, 
    HiOutlineHeart, 
    HiOutlineMap, 
    HiOutlineShieldCheck, 
    HiOutlineSparkles, 
    HiOutlineUsers 
} from 'react-icons/hi'

function About() {
  return (
    <>
    <Navbar/>

    <main className='min-h-screen bg-white pt-24'>

        {/* Hero Section */}

        <section className='relative flex min-h-[480px] items-center justify-center overflow-hidden'>

            <img 
            src="/jailam-rashad-lT9rqfG7lcQ-unsplash.jpg" 
            alt="Beautiful beach Picture" 
            className='absolute inset-0 h-full w-full object-cover blur-sm'
            />

            <div className='absolute inset-0 bg-black/55'/>

            <div className='relative z-10 mx-auto max-w-4xl px-5 text-center text-white'>
                <span className='inline-block rounded-full border border-white/30 bg-white/10 px-5 py-2 text-sm backdrop-blur-md'>
                    Discover the World With Us
                </span>

                <h1 className='mt-6 text-4xl font-extrabold leading-tight sm:text-6xl'>
                Every Journey Has
                <span className='block text-teal-300'>
                    A Story to Tell.
                </span>
                </h1>

                <p className='mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg'>
                At RealmRoam, we believe traveling is more than visiting places. It's about discovering new cultures, creating memories and experiencing life.
                </p>

                <a href="#our-story"
                className='mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-3 font-semibold text-gray-900 transition hover:scale-105'>
                    Discover Our Story
                    <HiOutlineArrowRight/>
                </a>

            </div>
        </section>

        {/* About Introduction */}

        <section
            id='our-story'
            className='mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-16'>

                {/* Images */}
                <div className='relative'>

                    <img 
                    src="/karina-syrotiuk-mBP1ziNUbh4-unsplash.jpg" 
                    alt="Travel planning with a world map" 
                    className='h-[420px] w-full rounded-3xl object-cover shadow-lg'
                    />

                    <div className='absolute -bottom-6 -right-3 rounded-2xl bg-teal-600 p-6 text-white shadow-xl sm:-right-6'>
                        <HiOutlineGlobeAlt className='text-4xl'/>
                        <p className='mt-2 text-2xl font-bold'>Explore</p>
                        <p className='text-sm text-teal-50'>Without Limits</p>
                    </div>

                </div>

            {/* Content */}
            <div className='mt-6 lg:mt-0'>

                <p className='font-semibold uppercase tracking-widest text-teal-600'>
                    Who We Are
                </p>

                <h2 className='mt-4 text-3xl font-bold leading-tight text-gray-900 sm:text-5xl'>
                    Making Every Journey
                    <span className='text-teal-600'>Extraordinary</span>
                </h2>
                
                <p className='mt-6 leading-7 text-gray-600'>
                Welcome to RealmRoam, your companion for discovering
                the beauty of the world. We are passionate about helping travelers explore amazing destinations and
                enjoy meaningful travel experiences.
                </p>

                <p className='mt-4 leading-7 text-gray-600'>
                From peaceful beaches and breathtaking mountains
                to exciting cities and hidden destinations, we want to make every journey memorable.
                </p>

                <div className='mt-7 space-y-4'>
                {[
                    "Discover unique destinations",
                    "Explore exciting travel experiences",
                    "create unforgettable memories"
                ].map((item, index) => (
                    <div key={index} className='flex items-center gap-3'>
                        <HiOutlineCheckCircle className='shrink-0 text-xl text-teal-600'/>
                        <span className='font-medium text-gray-700'>
                            {item}
                        </span>
                    </div>
                ))}
                </div>

                <Link
                    to="/destinations"
                    className='mt-8 inline-flex items-center gap-2 rounded-full bg-gray-900 px-7 py-3 font-semibold text-white transition hover:bg-teal-600'
                >
                    Explore Destinations
                    <HiOutlineArrowRight/>
                </Link>

            </div>
        </section>

        {/* Mission & Vision */}
        <section className='bg-gray-50 px-5 py-20 sm:px-8'>
            <div className='mx-auto max-w-7xl'>
                <div className='mb-14 text-center'>
                <p className='font-semibold uppercase tracking-widest text-teal-600'>
                    What Drives Us
                </p>

                <h2 className='mt-3 text-3xl font-bold text-gray-900 sm:text-5xl'>
                    Our Missiom & Vision
                </h2>

                <p className='mx-auto mt-4 max-w-2xl text-gray-500'>
                    Our passion for travel inspires everything we do.
                    We want to make discovering the world easier and more meaningful.
                </p>
                </div>

                <div className='grid gap-8 md:grid-cols-2'>

                <div className='rounded-3xl bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl sm:p-10'>

                    <div className='flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-3xl text-teal-600'>
                        <HiOutlineGlobeAlt/>
                    </div>

                    <h3 className='mt-6 text-2xl font-bold text-gray-900'>
                        Our Mission
                    </h3>

                    <p className='mt-4 leading-7 text-gray-600'>
                    To inspire people to explore the world by providing travel inspiration, carefully selected
                    destinations and memorable travel experiences.
                    </p>

                </div>

                <div className='rounded-3xl bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl sm:p-10'>

                    <div className='flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 text-3xl text-orange-500'>
                        <HiOutlineSparkles />
                    </div>

                    <h3 className='mt-6 text-2xl font-bold text-gray-900'>
                        Our Vision
                    </h3>

                    <p className='mt-4 leading-7 text-gray-600'>
                    To become a trusted travel companion where everyone can find inspiration, discover new places and create unforgettable memories.
                    </p>

                </div>

                </div>
            </div>
        </section>

        {/* Why Choose Us */}

        <section className='mx-auto max-w-7xl px-5 py-20 sm:px-8'>
            
            <div className='mb-14 text-center'>

                <p className='font-semibold uppercase tracking-widest text-teal-600'>
                    The RealmRoam Difference
                </p>

                <h2 className='mt-3 text-3xl font-bold text-gray-900 sm:text-5xl'>
                    Why Choose Us?
                </h2>

                <p className='mx-auto mt-4 max-w-2xl text-gray-500'>
                    We make discovering your next adventure exciting, inspiring and simple.
                </p>

            </div>

            <div className='grid gap-8 sm:grid-cols-2 lg:grid-cols-4'>
                {[
                    {
                        icon: <HiOutlineMap />,
                        title: "Amazing Destinations",
                        description: "Explore beautiful places and discover hidden travel gems."
                    },
                    {
                        icon: <HiOutlineHeart />,
                        title: "Personal Experiences",
                        description: "Find travel i9nspiration that matches your interests."
                    },
                    {
                        icon: <HiOutlineShieldCheck />,
                        title: "Travel Confidence",
                        description: "Find useful travel information to pal with confidence."
                    },
                    {
                        icon: <HiOutlineUsers />,
                        title: "Traveler Focused",
                        description: "We put memorable travel experiences at the heart of everything."
                    }
                ].map((item, index) => (
                    <div
                        key={index}
                        className='rounded-2xl border border-gray-100 bg-white p-7 text-center transition duration-300 hover:-translate-y-2 hover:border-teal-200 hover:shadow-xl'>
                        
                        <div className='mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-50 text-3xl text-teal-600'>
                            {item.icon}
                        </div>

                        <h3 className='mt-6 text-xl font-bold text-gray-900'>
                            {item.title}
                        </h3>

                        <p className='mt-3 text-sm leading-6 text-gray-500'>
                            {item.description}
                        </p>

                    </div>

                ))}

            </div>
        </section>

        {/* Travel Banner */}

        <section className='relative mx-5 mb-20 overflow-hidden rounded-3xl sm:mx-8'>
            <img 
            src="/Ohz-_fQ3ClLR4yKiflAtDbYTLl2KKupRv3guXuVdVv8bbx-2jBEtplQjjRUS1jkxdzyp7G40N7fW3p-EdR0rVqloS3Sx6NPvsfmi5s5_OBeFCw0Qcz7AQcVAFHJOMJRU99cLVoo4dv8KAClJRhrXrq-JC1C2j3HTxs9WLpm1RYGrTyhnRbZFHA-wCJEzf278.jpg" 
            alt="Beautiful Mountain landscape"
            className='absolute inset-0 h-full w-full object-cover blur-sm'
            />

            <div className='absolute inset-0 bg-black/60' />
                <div className='relative z-10 mx-auto max-w-4xl px-6 py-20 text-center text-white sm:py-24'>

                    <p className='font-semibold uppercase tracking-widest text-teal-300'>
                        Your Adventure Awaits
                    </p>

                    <h2 className='mt-4 text-3xl font-bold sn:text-5xl'>
                        The World Is Waiting.
                        <span className='block text-teal-300'>
                            Let's Explore It Together.
                        </span>
                    </h2>

                    <p className='mx-auto mt-5 max-w-2xl text-white/80'>
                        Start planning your next adventure and discover extraordinary places with RealmRoam.
                    </p>

                    <Link
                        to="/packages"
                        className='mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-3 font-semibold text-gray-900 transition hover:scale-105'>
                            Explore Travel Packages
                            <HiOutlineArrowRight/>
                    </Link>
                
            </div>
        </section>

    </main>
</>
  )
}

export default About;