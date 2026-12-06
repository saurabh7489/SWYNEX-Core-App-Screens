import React from 'react'

function Profile() {
  return (
    <div className='m-4'>
        <div className='w-[93vw] h-60 flex flex-col justify-center items-center'>

            <div className='h-40 w-40 bg-violet-100 rounded-full flex justify-center items-center text-black font-bold'>
                <span>profile</span>

            </div>
            <h1 className='font-bold mt-2 text-2xl'>Sarah Johnson</h1>
            <span className='font-light tracking-[2px]'>sarah.johnson@email.com</span>

        </div>

         <div className=' text-black flex justify-center items-center mt-10 '>

          <div className='p-6 pl-15 pr-15 mr-4 rounded-2xl bg-violet-100'>
            <h1 className='font-bold text-7xl'>12</h1>
            <span className='text-xl'><h1>habits Created</h1></span>
            </div>

            <div className='p-6 pl-15 pr-15  rounded-2xl bg-violet-100'>
            <h1 className='font-bold text-7xl'>7</h1>
            <span className='text-xl'><h1>Day Streak</h1></span>
            </div>

        </div>


        <div className='text-black mt-8'>

            <div className='rounded-2xl mb-4 p-5 pl-10 pr-10 bg-zinc-300'>
                <h1 className='font-bold '>Notifications</h1>
            </div>

            <div className='rounded-2xl mb-4 p-5 pl-10 pr-10 bg-zinc-300'>
                <h1 className='font-bold '>Theme</h1>
            </div>

            <div className='rounded-2xl mb-4 p-5 pl-10 pr-10 bg-zinc-300'>
                <h1 className='font-bold '>Daily Reminder</h1>
            </div>

            <div className='rounded-2xl mb-4 p-5 pl-10 pr-10 bg-zinc-300'>
                <h1 className='font-bold '>help & Support</h1>
            </div>

            <div className='rounded-2xl  p-5 pl-10 pr-10 bg-zinc-300'>
                <h1 className='font-bold '>About HabitLoop</h1>
            </div>

        </div>

        <div className='mt-10 mb-25'>
        <div className='bg-red-400 rounded-2xl flex justify-center p-3 items-center font-bold text-red-900 hover:bg-red-500 hover:text-red-950'>
        <h1>Log Out</h1>
        </div>

        </div>

    </div>
  )
}

export default Profile