import React from 'react';
import { Outlet } from 'react-router-dom';
import SimulationNotice from './SimulationNotice';
import Header from './Header';
import GNB from './GNB';
import Sidebar from './Sidebar';
import Footer from './Footer';

const Layout = () => {
  return (
    <>
      <SimulationNotice />
      <div id="skip_navi">
        <a href="#contents">본문 바로가기</a>
      </div>
      <Header />
      <GNB />
      <div className="contents_wrap">
        <Sidebar />
        <Outlet />
      </div>
      <Footer />
    </>
  );
};

export default Layout;
