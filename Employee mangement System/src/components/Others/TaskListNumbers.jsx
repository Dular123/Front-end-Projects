import React from 'react'

const TaskListNumbers = ({data}) => {
  return (
    <div className='flex mt-10 justify-between gap-5 screen'>
        <div className='py-6 px-9 rounded-xl w-[45%] bg-red-800'>
            <h2 className='text-3xl font-semibold'>{data.taskStats.newTask}</h2>
            <h3 className='text-xl font-medium'>New Task</h3>
        </div>
        <div className='py-6 px-9 rounded-xl w-[45%] bg-red-800'>
            <h2 className='text-3xl font-semibold'>{data.taskStats.completed}</h2>
            <h3 className='text-xl font-medium'>Completed</h3>
        </div>
        <div className='py-6 px-9 rounded-xl w-[45%] bg-red-800'>
            <h2 className='text-3xl font-semibold'>{data.taskStats.active}</h2>
            <h3 className='text-xl font-medium'>Acceptence</h3>
        </div>
        <div className='py-6 px-9 rounded-xl w-[45%] bg-red-800'>
            <h2 className='text-3xl font-semibold'>{data.taskStats.failed}</h2>
            <h3 className='text-xl font-medium'>Failed</h3>
        </div>
    </div>
  )
}

export default TaskListNumbers