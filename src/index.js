import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import Layout from "./components/layout/Layout";
import { BrowserRouter } from "react-router-dom";
import ProductContext from "./context/ProductContext";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <BrowserRouter>
    <ProductContext>
      <Layout>
        <App />
      </Layout>
    </ProductContext>
  </BrowserRouter>
);
