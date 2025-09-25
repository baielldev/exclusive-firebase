import React from "react";
import scss from "./services.module.scss";
import delivery from "../../../assets/delivery.svg";
import headphones from "../../../assets/Icon-Customer service.svg";
import succcess from "../../../assets/shield-tick.svg";
const Services = () => {
  return (
    <div className={scss.servicesContainer}>
      <div className="container">
        <div className={scss.services}>
          <div className={scss.servicesInfo}>
            <div className={scss.opacity}>
              <div className={scss.background}>
                <img src={delivery} alt="" />
              </div>
            </div>
            <h4>FREE AND FAST DELIVERY</h4>
            <p>Free delivery for all orders over $140</p>
          </div>{" "}
          <div className={scss.servicesInfo}>
            <div className={scss.opacity}>
              <div className={scss.background}>
                <img src={headphones} alt="" />
              </div>
            </div>
            <h4>24/7 CUSTOMER SERVICE</h4>
            <p>Friendly 24/7 customer support </p>
          </div>{" "}
          <div className={scss.servicesInfo}>
            <div className={scss.opacity}>
              <div className={scss.background}>
                <img src={succcess} alt="" />
              </div>
            </div>
            <h4>MONEY BACK GUARANTEE</h4>
            <p>We reurn money within 30 days</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
