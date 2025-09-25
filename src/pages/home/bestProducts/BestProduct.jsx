import React from "react";
import scss from "./bestProducts.module.scss";
import sony from "../../../assets/sony.svg";
import star from "../../../assets/Five star.svg";
import Card from "../../../ui/card/Card";
import keybard from "../../../assets/keyboard.svg";

const BestProduct = () => {
  const products = [
    {
      title: "HAVIT HV-G92 Gamepad",
      price: 120,
      discountPrice: 140,
      image: sony,
      star: star,
      ratingCount: 88,
    },
    {
      title: "AK-900 Wired Keyboard",
      price: 960,
      discountPrice: 1160,
      image: keybard,
      star: star,
      ratingCount: 75,
    },
    {
      title: "IPS LCD Gaming Monitor",
      price: 370,
      discountPrice: 400,
      image: keybard,
      star: star,
      ratingCount: 99,
    },
    {
      title: "HAVIT HV-G92 Gamepad",
      price: 375,
      discountPrice: 400,
      image: keybard,

      star: star,
      ratingCount: 99,
    },
  ];
  return (
    <section>
      <div className={scss.salesContainer}>
        <div className="container">
          <div className={scss.sales}>
            <div className={scss.salesTittle}>
              <div></div>
              <p>Today’s</p>
            </div>
            <div className={scss.salesContent}>
              <h1>Best Selling Products</h1>
              <div className={scss.btn}>
                <button>View All</button>
              </div>
            </div>
            <div className={scss.list}>
              {products.map((item, index) => (
                <Card
                  title={item.title}
                  price={item.price}
                  discountPrice={item.discountPrice}
                  image={item.image}
                  star={item.star}
                  ratingCount={item.ratingCount}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BestProduct;
