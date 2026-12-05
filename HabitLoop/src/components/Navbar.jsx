import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
     <div className='relative text-black font-bold'>
      
<div className='fixed bottom-2   flex gap-18 flex justify-between p-4  m-4 mb-0 rounded-2xl bg-zinc-300 '>
  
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