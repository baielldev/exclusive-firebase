import React from "react";
import scss from "./aboutPage.module.scss";
import womans from "../../assets/womans.svg";
import Rating from "./ratings/Rating";

const AboutPage = () => {
  return (
    <>
      <div className={scss.aboutContainer}>
        <div className="container">
          <div className={scss.aboutTop}>
            <p>Home / About</p>
          </div>
          <div className={scss.aboutContent}>
            <div className={scss.aboutText}>
              <h1>Our Story</h1>
              <p>
                Launced in 2015, Exclusive is South Asia’s premier online
                shopping makterplace with an active presense in Bangladesh.
                Supported <br /> by wide range of tailored marketing, data and
                service solutions, <br /> Exclusive has 10,500 sallers and 300
                brands and serves 3 <br /> millioons customers across the
                region.
              </p>
              <p>
                Exclusive has more than 1 Million products to offer, growing at
                a <br />
                very fast. Exclusive offers a diverse assotment in categories{" "}
                <br />
                ranging from consumer.
              </p>
            </div>
            <img src={womans} alt="" />
          </div>
        </div>
      </div>
      <Rating />
    </>
  );
};

export default AboutPage;
