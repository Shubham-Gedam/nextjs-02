import Link from 'next/link'
import React from 'react'

const Navbar = () => {
  return (
    <div className='bg-red-400 flex items-center justify-between px-6 text-2xl h-20 w-full'>
      <h1>sheryians</h1>
      <div className='flex gap-6 '>
            <Link href="/">Home</Link>   
            <Link href="/about">about</Link>   
            <Link href="/classroom">classroom</Link>   
            <Link href="/information">information</Link>
            <Link href="/cources">cource</Link>   
           
      </div>
    </div>
  )
}

export default Navbar
