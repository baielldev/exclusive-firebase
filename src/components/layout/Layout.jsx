import React from "react";
import scss from "./layout.module.scss";
import Header from "./header/Header";
import Footer from "./footer/Footer";

const Layout = ({ children }) => {
  return (
    <div className={scss.container}>
      <Header />
      <main className={scss.main}>{children}</main>
      <Footer />
    </div>
  );
};

export default Layout;
