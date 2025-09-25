import React from "react";
import scss from "./card.module.scss";
import star from "../../assets/Five star.svg";
import { useProduct } from "../../context/ProductContext";

const Card = ({ image, title, price, discountPrice, button }) => {
  return (
    <div className={scss.listBox}>
      <div className={scss.img}>
        <img src={image} alt={title} />
      </div>
      <div className={scss.listText}>
        <h2>{title}</h2>
        <div className={scss.price}>
          <p style={{ color: "rgba(219, 68, 68, 1)" }}>${price}</p>
          <p
            style={{
              textDecoration: "line-through",
              color: "#7f7f7f",
            }}
          >
            ${discountPrice}
          </p>
        </div>
        <div className={scss.rating}>
          <img src={star} alt="" />
          {/* <p style={{ color: "#7f7f7f" }}>({ratingCount})</p> */}
        </div>
        <button
          style={{
            background: "red",
            border: "none",
            height: "20px",
            borderRadius: "4px",
            width: "100%",
          }}
        >
          {button}
        </button>
      </div>
    </div>
  );
};

export default Card;
