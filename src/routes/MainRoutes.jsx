import React from "react";
import HomePage from "../pages/home/HomePage";
import ContactPage from "../pages/contact/ContactPage";
import AboutPage from "../pages/about/AboutPage";
import SignUp from "../pages/signUpPage/SignUp";
import { Route, Routes } from "react-router-dom";
import Login from "../pages/login/Login";
import AdminPage from "../pages/admin/AdminPage";
import Error from "../ui/error/Error";

const MainRoutes = () => {
  const routes = [
    {
      link: "/",
      element: <HomePage />,
    },
    {
      link: "/contact",
      element: <ContactPage />,
    },
    {
      link: "/about",
      element: <AboutPage />,
    },
    {
      link: "/admin",
      element: <AdminPage />,
    },
    {
      link: "/sign-up",
      element: <SignUp />,
    },
    {
      link: "/login",
      element: <Login />,
    },
  ];
  return (
    <div>
      <Routes>
        {routes.map((item, index) => (
          <Route key={index} path={item.link} element={item.element} />
        ))}
        <Route path="*" element={<Error />}></Route>
      </Routes>
    </div>
  );
};

export default MainRoutes;
