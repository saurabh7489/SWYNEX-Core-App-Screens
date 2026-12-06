import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
     <div className='relative    font-bold'>
      
<div className='fixed bottom-6  flex gap-16 p-4  mr-6  m-4 mb-0 rounded-2xl bg-zinc-300/40 backdrop-blur-md'>
  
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