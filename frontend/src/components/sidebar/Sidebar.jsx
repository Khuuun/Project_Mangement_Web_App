import React from 'react';
import { NavLink } from 'react-router-dom';
import { sidebarData } from './sidebarData';
import { useState } from 'react';

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true);
  return (
    <div className="px-7">
      Sidebar
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="mb-6 text-gray-300 hover:text-white"
      >
        {isOpen ? '←' : '→'}
      </button>
      <nav className="flex flex-col gap-2">
        {sidebarData.map((item) => (
          <NavLink key={item.path} to={item.path}>
            {isOpen && <span>{item.title}</span>}
          </NavLink>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;
