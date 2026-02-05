import React from "react";
import { Outlet } from "react-router";
import Navbar from "../navbar/Navbar";
import Footer from "../footer/footer";
import Search from "../navbar/search-bar/Search";

function HomeLayout() {
  return (
    <>
      <Navbar />
      <Search/>
      <Outlet />
      <Footer />
    </>
  );
}

export default HomeLayout;
