import React from 'react'

const TaskList = () => {
  return (
    <div id='tasklist' className=' flex overflow-x-auto items-center justify-start gap-5 flex-nowrap h-[55%] w-full mt-10'>
      <div className=' flex-shrink-0 h-full w-[300px] bg-red-400 rounded-xl' >
           <div className='flex justify-around  items-center  mt-3'>
            <h3 className='bg-red-600 px-3 py-1  text-sm rounded'>High</h3>
            <h4 className='text-sm '>12 Aug 2025</h4>
           </div>
           <div>
            <h2 className='text-xl mt-5 mx-9  font-bold'>Create a react project</h2>
            <p className='text-sm mt-2 mx-9'>Lorem ipsum dolor sit amet consectetur adipisicing elit.Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
           </div>
      </div>
      <div className=' flex-shrink-0 h-full w-[300px] bg-blue-400 rounded-xl' >
           <div className='flex justify-around  items-center  mt-3'>
            <h3 className='bg-red-600 px-3 py-1  text-sm rounded'>High</h3>
            <h4 className='text-sm '>12 Aug 2025</h4>
           </div>
           <div>
            <h2 className='text-xl mt-5 mx-9 font-bold'>Create a react project</h2>
            <p className='text-sm mt-2 mx-9'>Lorem ipsum dolor sit amet consectetur adipisicing elit.Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
           </div>
      </div>

<div className=' flex-shrink-0 h-full w-[300px] bg-green-400 rounded-xl' >
           <div className='flex justify-around  items-center  mt-3'>
            <h3 className='bg-red-600 px-3 py-1  text-sm rounded'>High</h3>
            <h4 className='text-sm '>12 Aug 2025</h4>
           </div>
           <div>
            <h2 className='text-xl mt-5 mx-9  font-bold'>Create a react project</h2>
            <p className='text-sm mt-2 mx-9'>Lorem ipsum dolor sit amet consectetur adipisicing elit.Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
           </div>
      </div>

<div className=' flex-shrink-0 h-full w-[300px] bg-yellow-400 rounded-xl' >
           <div className='flex justify-around  items-center  mt-3'>
            <h3 className='bg-red-600 px-3 py-1  text-sm rounded'>High</h3>
            <h4 className='text-sm '>12 Aug 2025</h4>
           </div>
           <div>
            <h2 className='text-xl mt-5 mx-9 font-bold'>Create a react project</h2>
            <p className='text-sm mt-2 mx-9'>Lorem ipsum dolor sit amet consectetur adipisicing elit.Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
           </div>
      </div>


     

        
    </div>
  )
}

export default TaskList
