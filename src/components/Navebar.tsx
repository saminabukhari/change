import React from 'react'
import Link from 'next/link'
const Navebar = () => {
  return (
    <div>
        <Link href="/">Home</Link>
        <Link href="/about">About me</Link>
        <Link href="/contact">Contact us</Link>
    </div>
  )
}

export default Navebar