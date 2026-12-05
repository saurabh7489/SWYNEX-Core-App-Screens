import React from 'react'

function Content() {
  return (

    <div>
<div className='flex font-bold justify-between m-4 text-lg'>
<div> <h1 className=''>HabitLoop</h1></div>
<div className='cursor-pointer'>noti</div>

    </div>

    <div className='m-4 mt-10'>
        <h1 className='font-bold text-2xl'>Good Morning,Sarah!</h1>
        <span className='font-light text-sm'>Make today a little better.</span>


        <div className='mt-6 rounded-2xl text-black bg-violet-200'>
            <div className='p-4 '>
        <h1 className='font-bold'>Today's Progress</h1>
        <h1>3 of 5 habits</h1>
        <progress min-0 max-100></progress></div>
        </div>


        <div className='mb-[250px] '>
            <h1 className='font-bold mt-6'>Today's Habits</h1>
            <div className='cursor-pointer'>
            <div className='mt-4 text-black font-bold bg-zinc-100 rounded-2xl'>
                <h1 className='p-4 '>Read 20 minutes</h1>
            </div>

            <div className='mt-4 text-black font-bold bg-zinc-100 rounded-2xl'>
                <h1 className='p-4 '>Practice coding</h1>
            </div>

            <div className='mt-4 text-black font-bold bg-zinc-100 rounded-2xl'>
                <h1 className='p-4 '>morning walk</h1>
            </div>

            <div className='mt-4 text-black font-bold bg-zinc-100 rounded-2xl'>
                <h1 className='p-4 '>drink 2l water</h1>
            </div>
        </div>
</div>

        <div>
            <div className=' fixed bottom-25 right-6 bg-violet-300 hover:bg-violet-400 h-15 w-15 rounded-[50px] flex justify-center items-center'>
                <h1 className='text-black font-bold cursor-pointer'>Add</h1>
            </div>
        </div>
        
    </div>
    </div>
  )
}

export default Content