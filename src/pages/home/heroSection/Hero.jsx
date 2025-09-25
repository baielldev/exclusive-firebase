import React from "react";
import scss from "./hero.module.scss";
import boomBox from "../../../assets/boomBox.svg";

const Hero = () => {
  return (
    <section>
      <div className={scss.hero}>
        <div className="container">
          <div className={scss.content}>
            <div className={scss.heroText}>
              <h4>Categories</h4>
              <h1>Enhance Your Music Experience</h1>
              <div className={scss.timer}>
                <div className={scss.timerBox}>
                  <p>23</p>
                  <span>Hours</span>
                </div>
                <div className={scss.timerBox}>
                  <p>05</p>
                  <span>Days</span>
                </div>
                <div className={scss.timerBox}>
                  <p>59</p>
                  <span>Minutes</span>
                </div>
                <div className={scss.timerBox}>
                  <p>15</p>
                  <span>Seconds</span>
                </div>
              </div>
              <button>Buy Now!</button>
            </div>
            <img src={boomBox} alt="" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
