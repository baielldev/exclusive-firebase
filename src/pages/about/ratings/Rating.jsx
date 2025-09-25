import React from "react";
import scss from "./rating.module.scss";
import { BsShop } from "react-icons/bs";
import { PiCurrencyCircleDollarLight } from "react-icons/pi";
import { LuShoppingBag } from "react-icons/lu";
import { FaSackDollar } from "react-icons/fa6";

const Rating = () => {
  return (
    <div className={scss.ratingContainer}>
      <div className="container">
        <div className={scss.ratingContent}>
          <div className={scss.servicesInfo}>
            <div className={scss.opacity}>
              <div className={scss.background}>
                <BsShop className={scss.svg} />
              </div>
            </div>
            <h4>10.5k </h4>
            <p>Sallers active our site</p>
          </div>
          <div className={scss.servicesInfo}>
            <div className={scss.opacity}>
              <div className={scss.background}>
                <PiCurrencyCircleDollarLight className={scss.svg} />
              </div>
            </div>
            <h4>33k</h4>
            <p>Mopnthly Produduct Sale</p>
          </div>
          <div className={scss.servicesInfo}>
            <div className={scss.opacity}>
              <div className={scss.background}>
                <LuShoppingBag className={scss.svg} />
              </div>
            </div>
            <h4>45.5k</h4>
            <p>Customer active in our site</p>
          </div>
          <div className={scss.servicesInfo}>
            <div className={scss.opacity}>
              <div className={scss.background}>
                <FaSackDollar className={scss.svg} />
              </div>
            </div>
            <h4>25k</h4>
            <p>Anual gross sale in our site</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Rating;
