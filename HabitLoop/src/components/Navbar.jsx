import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
     <div className='relative text-black font-bold'>
      
<div className='fixed bottom-3  flex gap-17 p-4  mr-6  m-4 mb-0 rounded-2xl bg-zinc-300 '>
  
<div>
  <h1 className='cursor-pointer'><Link to='/'>Home</Link> </h1>
</div>

<div>
  <h1 className='cursor-pointer'><Link to='/Habits'>Habits</Link> </h1>
</div>

<div>
  <h1 className='cursor-pointer'>
    <Link to='/Progress'>Progress</Link></h1>
</div>

<div>
  <h1 className='cursor-pointer'><Link to='/Profile'>Profile</Link></h1>
</div>

</div>



    </div>
  )
}

export default Navbar