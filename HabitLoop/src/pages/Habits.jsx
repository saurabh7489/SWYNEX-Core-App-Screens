import React from 'react'

function Habits() {
  return (
    <div className='m-4 '>
        <div className='mb-10 fixed top-4'>
<h1 className='font-bold text-2xl'> My Habits</h1>
<span className='font-light '>Consistency is everything.</span>

        </div>

        <div className='flex mt-30  mb-10 '>
      <div className='flex justify-center items-center rounded-4xl p-5 pl-10 pr-10 bg-violet-100 mr-2 hover:bg-violet-300'> <h1 className='font-bold text-black'>ALL</h1></div>


      <div className='flex justify-center items-center rounded-4xl p-5 pl-10 pr-10 bg-violet-100 mr-2 hover:bg-violet-300'> <h1 className='font-bold text-black'>Active</h1></div>


      <div className='justify-center items-center rounded-4xl p-5 pl-10 pr-10 bg-violet-100 mr-2 hover:bg-violet-300'> <h1 className='font-bold text-black'>Completed</h1></div>
        </div>



        <div className='mt-10 mb-35 text-black'>
        <div className='bg-zinc-200 rounded-2xl mb-5 p-6 pl-10 pr-10'>
          <h1 className='font-bold'>Read 20 minutes</h1><span className='font-light'>7 day straek</span>
          </div>

           <div className='bg-zinc-200 rounded-2xl mb-5 p-6 pl-10 pr-10'>
          <h1 className='font-bold'>Morning walk</h1>
          <span className='font-light'>5 day straek</span></div>

           <div className='bg-zinc-200 rounded-2xl mb-5 p-6 pl-10 pr-10'>
          <h1 className='font-bold'>Drink 2L water</h1><span className='font-light'>3 day straek</span>
          </div>

           <div className='bg-zinc-200 rounded-2xl mb-5 p-6 pl-10 pr-10'>
          <h1 className='font-bold'>Practice coding</h1><span className='font-light'>6 day straek</span>
          </div>
           <div className='bg-yellow-200 rounded-2xl mb-5 p-6 pl-10 pr-10'>
          <h1 className='font-bold'>Current Streak</h1><span className='font-light'>7 day </span>
          </div>
        </div>

<div className='  text-black justify-center items-center rounded-2xl mb-25 flex p-5 pl-10 pr-10 bg-violet-200 hover:bg-violet-400'>
  <div className=''>
    <h1 className='font-bold'>Add Habit</h1>
  </div>
</div>

    </div>
  )
}

export default Habits