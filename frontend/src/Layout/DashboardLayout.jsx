import React from 'react'
import Sidebar from '../components/sidebar/Sidebar';
import { Outlet } from 'react-router-dom';

const DashboardLayout = () => {
  return (
    <div className="flex h-full">
      <Sidebar />
      <div className='flex flex-col w-full items-center h-full'>
        <div>Topbar</div>
        <div className='h-full w-full'>
          <Outlet/>
        </div>
      </div>
    </div>
  );
}

export default DashboardLayout