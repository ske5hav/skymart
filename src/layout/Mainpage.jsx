
import React from 'react';
import Navbar from '../componant/Navbar';
import { Outlet } from 'react-router';
import './Mainpage.css';

const Mainpage = () => {
  return (
    <div className="main-layout">
      <Navbar />
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
};

export default Mainpage;
