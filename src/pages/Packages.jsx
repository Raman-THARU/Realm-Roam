import Navbar from "../Components/Navbar";
import { HiOutlineArrowRight, HiOutlineClock, HiOutlineLocationMarker } from 'react-icons/hi';
import { Link } from 'react-router-dom';

const packages =[
{
    id: 1,
    name: "Santorini, Greece",
    region: "Europe",
    duration: "5 Days / 4 Nights",
    price: "$599",
    oldprice: "$799",
    description:
    "Discover the beauty of Santorini, where whitewashed houses, blue seas, and stunning sunsets create a Mediterranean paradise.",
    image: 
    "/Europe/Greece/Santorini, Greece.jpg",
    tags: ["Mediterranean"],
},
{
    id: 2,
    name: "Kyoto, Japan",
    region: "Asia",
    duration: "7 Days / 6 Nights",
    price: "$799",
    oldprice: "$999",
    description:
    "Experience the magical beauty of Kyoto, featuring a traditional Japanese pagoda, vibrant autumn foliage, and breathtaking mountain views at sunset.",
    image:
    "/Asia/Japan/Kiyozumi Dera, Kyoto, Japan.jpg",
    tags: ["AutumnColors"],
},
{
    id: 3,
    name: "Palawan, Philippines",
    region: "Asia",
    duration: "4 Days / 3 Nights",
    price: "$399",
    oldprice: "$599",
    description:
    "El Nido, Philippines — a breathtaking tropical paradise with turquoise waters, lush limestone cliffs, and a stunning island coastline.",
    image:
    "/Asia/Philippines/El Nido, Philippines.jpg",
    tags: ["TropicalParadise"],
},
{
    id: 4,
    name: "Bora-Bora, Polynésie française",
    region: "Oceania",
    duration: "7 Days / 6 Nights",
    price: "$699",
    oldprice: "$799",
    description:
    "A breathtaking tropical lagoon surrounded by turquoise waters, coral reefs, and idyllic island resorts.",
    image:
    "/Oceana/French Polynesia/Bora-Bora, Polynésie française.jpg",
    tags: ["CoralReef"],
},
{
    id: 5,
    name: "Bridgetown, Barbados",
    region: "Caribbean",
    duration: "10 Days / 9 Nights",
    price: "$1199",
    oldprice: "$1499",
    description:
    "A beautiful tropical coastline with turquoise waters, gentle waves, palm trees, and a peaceful island atmosphere.",
    image:
    "/Caribbean/Barbados/Barbados.jpg",
    tags: ["CoastalEscape"],
},
{
    id: 6,
    name: "Dubai, United Arab Emirates",
    region: "Middle East",
    duration: "4 Days / 3 Nights",
    price: "$749",
    oldprice: "$949",
    description:
    "Dubai Marina's stunning skyline, surrounded by luxury yachts and beautiful waterfront views.",
    image:
    "/Middle-East/UAE/Dubai Marina - Dubai - United Arab Emirates.jpg",
    tags: ["Cityscape"],
},
];

function Packages() {
  return (
    <>
    <Navbar />
    <main className="min-h-screen bg-gray-50 pt-28">

        {/* Hero Section */}

        <section className="relative flex min-h-[380px] items-center justify-center overflow-hidden">

            <img 
            src="/jonathan-borba-H525pluUNVo-unsplash.jpg" 
            alt="Beach image with people"
            className='absolute inset-0 h-full w-full object-cover blur-sm' 
            />

            <div className='absolute inset-0 bg-black/55'/>

            <div className="relative z-10 px-5 text-center text-white">
                <span className='mb-5 inline-block rounded-full border border-white/30 bg-white/10 px-5 py-2 text-sm backdrop-blur-md'>
                    Explore More, Experience More
                </span>

                <h1 className="text-4xl font-extrabold sm:text-6xl">
                    Travel Packages
                </h1>

                <p className="mx-auto mt-5 max-w-2xl text-base text-white/85 sm:text-lg">
                Discover unforgettable journeys with carefully selected
                destinations and amazing travel experiences.
                </p>

                <a 
                href="#all-packages"
                className='mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-3 front-semibold text-gray-900 transition hover:scale-105'>
                    Explore Packages <HiOutlineArrowRight/>
                </a>
            </div>
        </section>

        {/* Packages Section */}

        <section 
            id="all-packages" 
            className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">

            <div className="mb-12 text-center">
                <p className="font-semibold uppercase tracking-widest text-teal-600">
                    Find Your Perfect Journey
                </p>

                <h2 className="mt-3 text-3xl font-bold text-gray-900 sm:text-5xl">
                    Our Travel Packages
                </h2>

                <p className="mx-auto mt-4 max-w-2xl text-gray-500">
                    From relaxing beach holidays to exciting adventures, find the perfect package for your next trip.
                </p>
            </div>

            <div className="grid items-stretch gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {packages.map((item) => (
                    <div
                        key={item.id}
                        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl"
                    >

                        {/* Image */}

                        <div className="relative h-60 overflow-hidden sm:h-64">
                            <img 
                            src={item.image} 
                            alt={item.name} 
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />

                            <span className="absolute left-4 top-4 rounded-full bg-white px-4 py-2 text-xs font-bold text-gray-900 shadow">
                                {item.tags}
                            </span>

                            <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-lg bg-slate-950/75 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur-md">
                            <HiOutlineClock className="text-teal-300" />
                                {item.duration}
                            </span>
                        </div>

                        {/* Content */}
                        <div className="flex flex-1 flex-col p-6">

                        <div className="flex items-center gap-2 text-sm font-medium text-teal-600">
                            <HiOutlineLocationMarker className="text-lg"/>{item.location}
                        </div>

                        <h3 className="mt-3 text-xl font-bold leading-snug text-slate-900 transition-colors group-hover:text-teal-600">
                            {item.name}
                        </h3>

                        <p className="mt-3 flex-1 text-sm leading-7 text-slate-500">
                            {item.description}
                        </p>

                        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">

                            <div>
                                <p className="text-xs font-medium text-slate-400">
                                    Starting from
                                </p>

                                <div className="mt-1 flex items-center gap-2">
                                    <span className="text-2xl font-extrabold text-slate-900">
                                        {item.price}
                                    </span>

                                    <span className="text-sm text-slate-400 line-through">
                                        {item.oldprice}
                                    </span>

                                </div>

                            </div>

                            <Link
                            to="/contact"
                            className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-teal-600 hover:shadow-lg">
                                Book Now
                                <HiOutlineArrowRight />
                            </Link>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    </section>

        {/* Bottom CTA */}
        <section className="bg-gray-900 px-5 py-16 text-center text-white">
            <h2 className="text-3xl font-bold sm:text-4xl">
                Can't Find Your Dream Trip?
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-gray-300">
                Let us help you create a personalized travel experience made just for you.
            </p>

            <Link
            to="/contact"
            className="mt-7 inline-block rounded-full bg-white px-8 py-3 font-semibold text-gray-900 transition hover:bg-teal-500 hover:text-white">
                Plan My Trip
            </Link>
        </section>
    </main>
    </>
  )
}

export default Packages;