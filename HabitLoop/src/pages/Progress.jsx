import React from 'react'

function Progress() {
  return (
    <div className='m-4 '>

      <div className=' fixed top-4'>
        <h1 className='text-white font-bold text-2xl'>Your Progress </h1>
        <span className='font-light '>Keep going,you're doing great!</span>
        </div>

        <div className=' text-black flex justify-center items-center mt-30 '>

          <div className='p-6 pl-15 pr-15 mr-4 rounded-2xl bg-amber-50'>
            <h1 className='font-bold text-7xl'>7</h1>
            <span className='text-xl'><h1>current <h1>Streak</h1></h1></span>
            </div>

            <div className='p-6 pl-15 pr-15  rounded-2xl bg-amber-50'>
            <h1 className='font-bold text-7xl'>14</h1>
            <span className='text-xl'><h1>Longest <h1>Streak</h1></h1></span>
            </div>

        </div>

        <div className='mt-10'>
      <div className='rounded-2xl h-[200px] w-[430px] bg-zinc-200 '>
        <h1 className='text-black font-bold p-2 pl-4 '>Weekly Progress</h1>
      </div>

        </div>

        <div className='mt-3'>
      <div className='rounded-2xl h-[200px] w-[430px] bg-zinc-200 '>
        <h1 className='text-black font-bold p-2 pl-4 '>Monthly Activity</h1>
      </div>

        </div>

        <div className=' mt-15 mb-22 rounded-2xl p-5  bg-violet-200'>
          <div>
            <span className='text-black'>Most Consistant Habit</span>
            <h1 className='font-bold text-black flex justify-between'>Reading <span>92%</span></h1>
            </div>
        </div>

    </div>
  )
}

export default Progress