import React from 'react'
import { Link } from 'react-router-dom'
import { navLink } from '../data/navData'

function Navbar() {
  return (
    <div className='bg-blue-800 px-8 py-2 flex justify-between text-white'>

      <h1 className='text-xl font-bold'>My React App</h1>

      <div className='flex gap-6'>
        <ul className= 'flex gap-4'>
          {
            navLink.map(data => (
              <li key={data.id}>
                <Link className='text-gray-200 font-semibold' to={data.href}>{data.name}</Link>
              </li>
            ))
          }
        </ul>
      </div>

    </div>
  )
}

export default Navbar;