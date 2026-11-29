import React from 'react'
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa'
import { HiOutlineArrowRight, HiOutlineLocationMarker, HiOutlineMail, HiOutlinePhone } from 'react-icons/hi'
import { Link } from 'react-router-dom'

function Footer() {

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Destinations', path: '/destinations' },
    { name: 'Travel Packages', path: '/packages' },
    { name: 'Special Offers', path: '/offers' },
    { name: 'Contact Us', path: '/contact' }
]

  const destinations = [
    'Nepal',
    'Switzerland',
    'Greece',
    'Italy',
    'Japan',
    'Norway'
  ]

  const socialLinks = [
    { 
      icon: <FaFacebookF />, 
      link: 'https://www.facebook.com/', 
      label: 'Facebook' 
    },
    { 
      icon: <FaInstagram />, 
      link: 'https://www.instagram.com/', 
      label: 'Instagram' 
    },
    { icon: <FaTwitter />, 
      link: 'https://www.twitter.com/', 
      label: 'Twitter' 
    },
    { icon: <FaYoutube />, 
      link: 'https://www.youtube.com/', 
      label: 'YouTube' }
  ]

  return (
    <footer className='bg-gray-950 text-white'>

      {/* Main Footer */}

      <div className='mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:px-10'>

        {/* Brand Section */}

        <div>

          <Link to="/" className='mb-5 inline-flex items-center gap-3'>
          <img 
          src="/RealmRoam.png" 
          alt="RealmRoam Logo"
          className='h-10 w-10 object-contain' 
          />

          <span className='text-2xl font-bold tracking-wide'>
            Realm<span className='text-teal-400'>Roam</span>
          </span>

          </Link>

          <p className='max-w-xs text-sm leading-7 text-gray-400'>
            Explore the world with RealmRoam. Discover beautiful destinations, unforgettable experiences and journeys
            worth remembering.
          </p>

          {/* Social Media */}

          <div className='mt-7 flex items-center gap-3'>

            {socialLinks.map((social, index) => (
              <a
              key={index}
              href={social.link}
              target='_blank'
              rel='noopener noreferrer'
              aria-label={social.label}
              className='flex h-10 w-10 items-center justify-center rounded-full border border-gray-700 text-gray-300 transition duration-300 hover:border-teal-400 hover:bg-teal-500 hover:text-white'
              >
                {social.icon}
              </a>
            ))}

          </div>

        </div>
            
            {/* Quick Links */}

            <div>

              <h3 className='mb-6 text-lg font-semibold'>
                Quick Links
              </h3>

              <ul className='space-y-4'>
                {quickLinks.map((item,index) =>(
                  <li key={index}>
                    <Link
                      to={item.path}
                      className='text-sm text-gray-400 transition hover:pl-2 hover:text-teal-400'
                      >
                        {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Popular Destinations */}

            <div>

              <h3 className='mb-6 text-lg font-semibold'>
                Top Destinations
              </h3>

              <ul className='space-y-4'>
                
                {destinations.map((place,index) => (
                  <li key={index}>
                    <span className='cursor-pointer text-sm text-gray-400 transition hover:text-teal-400 hover:pl-2'>
                      {place}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Section */}

            <div className='space-y-5'>

              <h3 className='text-lg font-semibold'>
                Get In Touch
              </h3>

                  {/* Location */}

              <div className='flex items-start gap-3'>
                <HiOutlineLocationMarker className='mt-1 shrink-0 text-xl text-teal-400'/>
                <p className='text-sm leading-6 text-gray-400'>
                  Nepal
                  </p>
              </div>

                {/* Phone */}

        
              <div className='flex items-center gap-3'>
                <HiOutlinePhone className='shrink-0 text-xl text-teal-400'/>
                <p className='text-sm text-gray-400'>
                  +977 9800000000
                </p>
              </div>

                {/* Email */}


              <div className='flex items-center gap-3'>
                <HiOutlineMail className='shrink-0 text-xl text-teal-400'/>
                <p className='break-all text-sm text-gray-400'>
                  hello@realmroam.com
                </p>
              </div>

              {/* NewsLetter */}

              <div className='mt-8'>
                <h4 className='mb-3 font-semibold'>
                  Travel Updates
                </h4>

                <form 
                  onSubmit={(e) => {
                    e.preventDefault()
                    alert('Thank you for subscribing!')
                  }}
                  className='flex overflow-hidden rounded-full border border-gray-700 bg-gray-900'>

                    <input 
                      type="email"
                      required
                      placeholder='Your email address'
                      aria-label='Your email address'
                      className='min-w-0 flex-1 bg-transparent px-4 py-3 text-sm text-white outline-none placeholder:text-gray-500'/>

                      <button
                        type='submit'
                        aria-label='Subscribe'
                        className='flex shrink-0 items-center justify-center bg-teal-500 px-4 text-white transition hover:bg-teal-600'>
                        <HiOutlineArrowRight className='text-xl'/>
                      </button>

                  </form>

              </div>

            </div>
</div>
            {/* Bottom Footer */}

            <div className='border-t border-gray-800'>
              <div className='mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 text-center sm:px-8 md:flex-row lg:px-10'>
                  
                  <p className='text-sm text-gray-500'>
                    © {new Date().getFullYear()} RealmRoam. All rights reserved.
                  </p>
                  
                  <div className='flex flex-wrap justify-center gap-6 text-sm text-gray-500'>

                    <a href="#" className='transition hover:text-teal-400'>
                      Privacy Policy
                    </a>

                    <a href="#" className='transition hover:text-teal-400'>
                      Terms & Conditions
                    </a>

                  </div>
              </div>
            </div>


    </footer>
  )
}

export default Footer;