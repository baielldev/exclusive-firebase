import React from "react";
import scss from "./outProducts.module.scss";
import Card from "../../../ui/card/Card";
import sony from "../../../assets/sony.svg";
import star from "../../../assets/Five star.svg";

const OurProducts = () => {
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
      title: "HAVIT HV-G92 Gamepad",
      price: 120,
      discountPrice: 140,
      image: sony,
      star: star,
      ratingCount: 88,
    },
    {
      title: "HAVIT HV-G92 Gamepad",
      price: 120,
      discountPrice: 140,
      image: sony,
      star: star,
      ratingCount: 88,
    },
    {
      title: "HAVIT HV-G92 Gamepad",
      price: 120,
      discountPrice: 140,
      image: sony,
      star: star,
      ratingCount: 88,
    },
    {
      title: "HAVIT HV-G92 Gamepad",
      price: 120,
      discountPrice: 140,
      image: sony,
      star: star,
      ratingCount: 88,
    },
    {
      title: "HAVIT HV-G92 Gamepad",
      price: 120,
      discountPrice: 140,
      image: sony,
      star: star,
      ratingCount: 88,
    },
    {
      title: "HAVIT HV-G92 Gamepad",
      price: 120,
      discountPrice: 140,
      image: sony,
      star: star,
      ratingCount: 88,
    },
    {
      title: "HAVIT HV-G92 Gamepad",
      price: 120,
      discountPrice: 140,
      image: sony,
      star: star,
      ratingCount: 88,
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
              <h1>Explore Our Products</h1>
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
            <div className={scss.btn}>
              <button>View All Products</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurProducts;
