import React from 'react'
import Link from 'next/link'
const Navbar = () => {
  return (
    <div className='p-5 bg-blue-300 flex justify-around'>
        <Link href="/">Home page</Link>
        <Link href="/contact">contact page</Link>
        <Link href="/about">about page</Link>
      
    </div>
  )
}

export default Navbar
