import React, { useEffect } from "react";
import scss from "./sales.module.scss";
import sony from "../../../assets/sony.svg";
import star from "../../../assets/Five star.svg";
import Card from "../../../ui/card/Card";
import keybard from "../../../assets/keyboard.svg";
import { useProduct } from "../../../context/ProductContext";

const Sales = () => {
  const { getProduct, data, deleteProduct, user } = useProduct();

  useEffect(() => {
    getProduct();
  }, []);

  // const products = [
  //   {
  //     title: "HAVIT HV-G92 Gamepad",
  //     price: 120,
  //     discountPrice: 140,
  //     image: sony,
  //     star: star,
  //     ratingCount: 88,
  //   },
  //   {
  //     title: "AK-900 Wired Keyboard",
  //     price: 960,
  //     discountPrice: 1160,
  //     image: keybard,
  //     star: star,
  //     ratingCount: 75,
  //   },
  //   {
  //     title: "IPS LCD Gaming Monitor",
  //     price: 370,
  //     discountPrice: 400,
  //     image: keybard,
  //     star: star,
  //     ratingCount: 99,
  //   },
  //   {
  //     title: "HAVIT HV-G92 Gamepad",
  //     price: 375,
  //     discountPrice: 400,
  //     image: keybard,
  //     star: star,
  //     ratingCount: 99,
  //   },
  //   {
  //     title: "HAVIT HV-G92 Gamepad",
  //     price: 375,
  //     discountPrice: 400,
  //     image: keybard,
  //     star: star,
  //     ratingCount: 99,
  //   },
  // ];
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
              <h1>Flash Sales</h1>
              <div className={scss.timeBox}>
                <p>Days</p>
                <h2>03</h2>
              </div>
              <span>:</span>
              <div className={scss.timeBox}>
                <p>Hours</p>
                <h2>23</h2>
              </div>
              <span>:</span>
              <div className={scss.timeBox}>
                <p>Minutes</p>
                <h2>19</h2>
              </div>
              <span>:</span>
              <div className={scss.timeBox}>
                <p>Seconds</p>
                <h2>56</h2>
              </div>
            </div>
            <div className={scss.list}>
              {data.map((item, index) => (
                <Card
                  title={item.name}
                  price={item.price}
                  discountPrice={item.discount}
                  image={item.image}
                  star={item.descr}
                  ratingCount={item.ratingCount}
                  button={
                    <button
                      style={{
                        background: "red",
                        border: "none",
                        color: "#fff",
                        fontSize: "16px",
                        width: "100%",
                      }}
                      onClick={() => deleteProduct(item._id)}
                    >
                      delete
                    </button>
                  }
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

export default Sales;
