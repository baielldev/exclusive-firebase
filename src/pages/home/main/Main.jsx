import React from "react";
import scss from "./main.module.scss";
import apple from "../../../assets/Apple.svg";
import iphone from "../../../assets/iphone.svg";
import { IoArrowForward } from "react-icons/io5";

const Main = () => {
  return (
    <section>
      <div className={scss.MainContainer}>
        <div className="container">
          <div className={scss.MainContent}>
            <div className={scss.sideBar}>
              <div className={scss.category}>
                <ul>
                  <li>Woman’s Fashion</li>
                  <li>Men’s Fashion</li>
                  <li>Electronics</li>
                  <li>Home & Lifestyle</li>
                  <li>Medicine</li>
                  <li>Sports & Outdoor</li>
                  <li>Baby’s & Toys</li>
                  <li>Groceries & Pets</li>
                  <li>Health & Beauty</li>
                </ul>
              </div>
            </div>
            <div className={scss.banner}>
              <div className={scss.bannerText}>
                <div className={scss.tittle}>
                  <img src={apple} alt="apple" />
                  <p>iPhone 14 Series</p>
                </div>
                <h1>Up to 10% off Voucher</h1>
                <div className={scss.shop}>
                  <a href="#">Shop Now</a>
                  <IoArrowForward style={{ color: "white" }} />
                </div>
              </div>
              <img src={iphone} alt="" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Main;
