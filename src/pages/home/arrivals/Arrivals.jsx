import React from "react";
import scss from "./arrivals.module.scss";
import playstation from "../../../assets/playstation.svg";
import woman from "../../../assets/woman.svg";
import speakers from "../../../assets/speakers.svg";
import perfume from "../../../assets/perfume.svg";

const Arrivals = () => {
  return (
    <div className={scss.arrivalsContainer}>
      <div className="container">
        <div className={scss.arrivals}>
          <div className={scss.title}>
            <div></div>
            <p>Featured</p>
          </div>
          <div className={scss.arrivalsContent}>
            <h1>New Arrival</h1>
            <div className={scss.product}>
              <div className={scss.card}>
                <h3>PlayStation 5</h3>
                <p>Black and White version of the PS5 coming out on sale.</p>
                <a href="">Shop Now</a>
                <img className={scss.playstation} src={playstation} alt="" />
              </div>
              <div className={scss.products}>
                <div className={scss.card2}>
                  <h3>Women’s Collections</h3>
                  <p>Featured woman collections that give you another vibe.</p>
                  <a href="">Shop Now</a>
                  <img className={scss.woman} src={woman} alt="" />
                </div>
                <div className={scss.small}>
                  <div className={scss.card3}>
                    <h3>Speakers</h3>
                    <p>Amazon wireless speakers</p>
                    <a href="">Shop Now</a>
                    <img className={scss.woman} src={speakers} alt="" />
                  </div>
                  <div className={scss.card3}>
                    <h3>Perfume</h3>
                    <p>GUCCI INTENSE OUD EDP</p>
                    <a href="">Shop Now</a>
                    <img className={scss.woman} src={perfume} alt="" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Arrivals;
