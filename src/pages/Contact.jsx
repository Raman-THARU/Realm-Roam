import React from 'react'
import Navbar from '../Components/Navbar'
import { 
    HiOutlineLocationMarker, 
    HiOutlineMail, 
    HiOutlinePhone 
    } from 'react-icons/hi'

function Contact() {
  return (
    <>
        <Navbar/>

        <main className='min-h-screen bg-gray-50 pt-32 pb-20'>
            <section className='mx-auto max-w-6xl px-5'>

                <div className='mb-12 text-center'>
                    <p className='font-semibold uppercase tracking-widest text-teal-600'>
                        Get In Touch
                    </p>

                    <h1 className='mt-3 text-4xl font-bold text-gray-900 sm:text-5xl'>
                        Contact RealRoam
                    </h1>

                    <p className='mx-auto mt-4 max-w-xl text-gray-500'>
                        Have questions or planning your next adventure?
                        We'd love to hear from you.
                    </p>
                </div>

                <div className='grid gap-10 rounded-3xl bg-white p-6 shadow-lg md:grid-cols-2 md:p-10'>

                    {/* Contact Information */}

                    <div className='rounded-2xl bg-gray-900 p-8 text-white'>
                        <h2 className='text-2xl font-bold'>
                            Let's Talk!
                        </h2>

                        <p className='mt-4 leading-7 text-gray-300'>
                            Get in touch with us and let's start planning your next unforgettable journey.
                        </p>

                        <div className='mt-10 flex items-center gap-4'>
                            <HiOutlinePhone className='text-2xl text-teal-400'/>
                            <div>
                                <p className='text-sm text-gray-400'>Phone</p>
                                <p>+977 9800000000</p>
                            </div>
                        </div>

                        <div className='flex items-center gap-4'>
                            <HiOutlineMail className='text-2xl text-teal-400'/>
                            <div>
                                <p className='text-sm text-gray-400'>Email</p>
                                <p>hello@realmroam.com</p>
                            </div>
                        </div>

                        <div className='flex items-center gap-4'>
                            <HiOutlineLocationMarker className='text-2xl text-teal-400'/>
                            <div>
                                <p className='text-sm text-gray-400'>Location</p>
                                <p>Nepal</p>
                            </div>
                        </div>

                </div>

                {/* Contact Form */}

                <form 
                    onSubmit={(e) => {
                        e.preventDefault();
                        alert("Thank you for contacting RealmRoam");
                    }}
                    className='space-y-5'
                    >

                        <div>
                            <label className='mb-2 block font-medium text-gray-700'>
                                Name
                            </label>
                            <input 
                            type="text"
                            placeholder='Enter your name'
                            required
                            className='w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-teal-500'
                            />
                        </div>

                        <div>
                            <label className='mb-2 block font-medium text-gray-700'>
                            Email Address
                            </label>
                            <input 
                            type="email"
                            placeholder='Enter your email'
                            required
                            className='w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-teal-500'
                            />
                        </div>

                        <div>
                            <label className='mb-2 block font-medium text-gray-700'>
                                Subject
                            </label>
                            <input 
                            type="text" 
                            placeholder='How can we help?'
                            required
                            className='w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-teal-500'
                            />
                        </div>

                        <button 
                            type='submit'
                            className='w-full rounded-full bg-gray-900 py-4 font-semibold text-white transition hover:bg-teal-600'>
                            Send Message
                        </button>
                    </form>
                </div>
            </section>
        </main>
</>
  );
}

export default Contact;