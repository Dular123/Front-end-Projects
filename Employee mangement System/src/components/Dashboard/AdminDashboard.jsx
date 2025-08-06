import React from 'react'
import Header from '../Others/Header'
import CreateTask from '../Others/CreateTask'
import AllTask from '../Others/AllTask'

const AdminDashboard = (props) => {
  return (
    <div className='h-screen w-full bg-black flex flex-col p-5 overflow-hidden'>
      <Header changeUser={props.changeUser} />
      <CreateTask />
      <div className='flex-1 overflow-hidden mt-5'>
        <AllTask />
      </div>
    </div>
  )
}

export default AdminDashboard
