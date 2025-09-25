import React from "react";
import scss from "./category.module.scss";
import { IoIosPhonePortrait } from "react-icons/io";
import { HiOutlineComputerDesktop } from "react-icons/hi2";
import { IoWatchOutline } from "react-icons/io5";
import { CiCamera } from "react-icons/ci";
import { IoHeadsetOutline } from "react-icons/io5";
import { IoGameControllerOutline } from "react-icons/io5";

const Category = () => {
  return (
    <section>
      <div className={scss.mainCategories}>
        <div className="container">
          <div className={scss.categoryTittle}>
            <div></div>
            <p>Categories</p>
          </div>
          <h1>Browse By Category</h1>
          <div className={scss.categoryCards}>
            <div className={scss.card}>
              <IoIosPhonePortrait
                style={{ fontSize: "56px" }}
                className={scss.categoryIcon}
              />
              <p>Phones</p>
            </div>
            <div className={scss.card}>
              <HiOutlineComputerDesktop
                style={{ fontSize: "56px" }}
                className={scss.categoryIcon}
              />
              <p>Computers</p>
            </div>
            <div className={scss.card}>
              <IoWatchOutline
                style={{ fontSize: "56px" }}
                className={scss.categoryIcon}
              />
              <p>SmartWatch</p>
            </div>
            <div className={scss.card}>
              <CiCamera
                style={{ fontSize: "56px" }}
                className={scss.categoryIcon}
              />
              <p>Camera</p>
            </div>
            <div className={scss.card}>
              <IoHeadsetOutline
                style={{ fontSize: "56px" }}
                className={scss.categoryIcon}
              />
              <p>HeadPhones</p>
            </div>
            <div className={scss.card}>
              <IoGameControllerOutline
                style={{ fontSize: "56px" }}
                className={scss.categoryIcon}
              />
              <p>Gaming</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Category;
