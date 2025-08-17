import React from 'react'

const CreateTask = () => {
  return (
    <div>
      <div className='p-5 bg-[#1C1C1C] mt-7 rounded'>
        <form className='flex flex-wrap w-full items-start justify-between'>
           <div className='w-1/2'>
            <div>
                <h3 className='text-sm text-gray-300 mb-0.5'>Task title</h3>
                <input className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4' type="text" placeholder='Make UI design' />
            </div>
            <div>
                <h3 className='text-sm text-gray-300 mb-0.5'>Date</h3>
                <input className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px]  border-gray-400 mb-4' type="date" placeholder='' />
            </div>
            <div>
                <h3 className='text-sm text-gray-300 mb-0.5'>Assigned to</h3>
                <input className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px]  border-gray-400 mb-4' type="text" placeholder='enter employee name'/>
            </div>
            <div>
                <h3 className='text-sm text-gray-300 mb-0.5'>Category</h3>
                <input className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px]  border-gray-400 mb-4' type="text"  placeholder='dev,program,code'/>
            </div>
           </div>

           <div className='w-2/5'>
            <h3 className='text-sm text-gray-300 mb-0.5'>Description</h3>
            <textarea className='h-44 w-full text-sm py-2 px-4 rounded outline-none bg-transparent border-[1px] border-gray-400'></textarea>
            <button className='w-full bg-emerald-500 py-3 hover:bg-emerald-600 px-5 rounded text-sm mt-4'>Create Task</button>
           </div>
        </form>
      </div>
    </div>
  )
}

export default CreateTask
