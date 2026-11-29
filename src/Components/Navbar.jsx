import { useState } from 'react'
import { Navlinks } from '../Datas/Navlinks'
import { NavLink } from 'react-router-dom'
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";

function Navbar() {
    const  [open, setOpen]= useState(false);

    const closeMenu = () => {
        setOpen(false);
    };

  return (
    
<header className='fixed top-4 left-1/2 z-50 w-[94%] max-w-7xl -translate-x-1/2 sm:top-6 sm:w-[92%]'>

        {/* Main Navbar */}

    <div className='relative flex items-center justify-between rounded-2xl border border-white/20 bg-black/20 px-4 py-3 shadow backdrop-blur-xl sm:px-6 md:px-8 lg:px-10'>

        {/* Logo/Website Name */}

        <NavLink
            to="/"
            onClick={closeMenu}
            className='flex shrink-0 items-center gap-2 text-white'
            >
            <img 
            src="RealmRoam.png"
            alt="RealmRoam Logo"
            className='h-auto w-36 max-w-[150px] sm:h-8 sm:w-8'
            />

            <h1 className='text-lg font-bold tracking-wide sm-text-xl'>
            RealmRoam
            </h1>
        </NavLink>

    {/* Desktop Navigation */}

    <nav className='hidden lg:block'>
        <ul className='flex items-center gap xl:gap-8'>
            {Navlinks.map((Link, index) =>(
                <li key={index}>
                    <NavLink
                    to={Link.path}
                    className={({ isActive }) => 
                    `whitespace-nowrap text-sm font-medium transition duration-300 ${
                        isActive
                        ? "text-white"
                        : "text-white/80 hover:text-white"
                    }`
                    }
                    >
                        {Link.name}
                    </NavLink>
                </li>
            ))}
        </ul>
    </nav>
        
        {/* Book Now-Desktop */}
        <a 
        href="/packages"
        className='hidden shrink-0 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-gray-900 transition duration-300 hover:scale-105 hover:bg-gray-200 lg:block xl:px-7 xl:py-3'> 
        Book Now
        </a>

        {/* Mobile Menu Button */}
        
        <button
            type='button'
            onClick={() => setOpen((prev) => !prev )}
            className='flex h-10 w-10 items-center justify-center rounded-full text-2xl text-white transition hover:bg-white/10 lg:hidden'
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            >
                {open ? <HiOutlineX/> : <HiOutlineMenu />}
        </button>
    </div>

        {/* Mobile/ Tablet Dropdown */}
    
    <div
    className={`absolute left-0 right-0 top-full mt-3 overflow-hidden rounded-2xl border border-white/20 bg-black/50 shadow-xl backdrop-blur-2xl transition-all duration-300 lg:hidden ${
        open
        ? "visible translate-y-0 opacity-100"
        : "invisible -translate-y-3 opacity-0 pointer-events-none"
    }`}
    >
        <nav className='p-5 sm:p-6'>
            <ul className='flex flex-col gap-1'>
            {Navlinks.map((Link, index) => (
                <li key={index}>
                    <NavLink
                        to={Link.path}
                        onClick={closeMenu}
                        className={({ isActive }) =>
                        `block rounded-xl px-4 py-3 text-sm font-medium transition duration-300 ${
                        isActive
                        ? "bg-white/15 text-white"
                        : "text-white/80 hover:ng-white/10 hover:text-white"
                        }`
                    }
                    >
                        {Link.name}
                    </NavLink>
                </li>
            ))}
            </ul>

            {/* Mobile Book*/}

            <a 
            href="/packages"
            onClick={closeMenu}
            className='mt-4 block rounded-full bg-white px-5 py-3 text-center text-sm font-semibold text-gray-900 transition hover:bg-gray-200'>
            Book Now
            </a>
        </nav>
    </div>
</header>
  );
}

export default Navbar;