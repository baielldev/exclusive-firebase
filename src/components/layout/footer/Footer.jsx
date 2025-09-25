import React from "react";
import scss from "./footer.module.scss";
import Qr from "../../../assets/Qrcode 1.svg";
import playMarket from "../../../assets/play market.svg";
import appstore from "../../../assets/appstore.svg";
import { PiPaperPlaneRightThin } from "react-icons/pi";

import facebook from "../../../assets/Facebook.svg";
import twitter from "../../../assets/twitter.svg";
import instagram from "../../../assets/instagram.svg";
import linkedIn from "../../../assets/Icon-Linkedin.svg";
const Footer = () => {
  return (
    <div className={scss.Footer}>
      <div className="container">
        <div className={scss.footer}>
          <div class={scss.footerContent}>
            <h3>Exclusive</h3>
            <h4>Subscribe</h4>
            <p>Get 10% off your first order</p>
            <form style={{ position: "relative" }} class={scss.subscribeForm}>
              <input type="email" placeholder="Enter your email" />
              <PiPaperPlaneRightThin
                style={{
                  position: "absolute",
                  right: "10",
                  fontSize: "22",
                  color: "#fff",
                }}
              />
            </form>
          </div>

          <div class={scss.footerContent}>
            <h3>Support</h3>
            <p>
              111 Bijoy sarani, Dhaka,
              <br />
              DH 1515, Bangladesh.
            </p>
            <p>exclusive@gmail.com</p>
            <p>+88015-88888-9999</p>
          </div>

          <div class={scss.footerContent}>
            <h3>Account</h3>
            <ul>
              <li>
                <a href="">My Account</a>
              </li>
              <li>
                <a href="#">Login / Register</a>
              </li>
              <li>
                <a href="#">Cart</a>
              </li>
              <li>
                <a href="#">Wishlist</a>
              </li>
            </ul>
          </div>

          <div class={scss.footerContent}>
            <h3>Quick Link</h3>
            <ul>
              <li>
                <a href="#">Privacy Policy</a>
              </li>
              <li>
                <a href="#">Terms Of Use</a>
              </li>
              <li>
                <a href="#">FAQ</a>
              </li>
              <li>
                <a href="#">Contact</a>
              </li>
            </ul>
          </div>

          <div class={scss.footerContent}>
            <h3>Download App</h3>
            <p>Save $3 with App New User Only</p>
            <div class={scss.appDownload}>
              <img src={Qr} alt="QR Code" />
              <div class={scss.storeButtons}>
                <img src={playMarket} alt="Get it on Google Play" />
                <img src={appstore} alt="Download on the App Store" />
              </div>
            </div>
            <div class={scss.socialIcons}>
              <a href="#">
                <img src={facebook} alt="Facebook" />
              </a>
              <a href="#">
                <img src={twitter} alt="Twitter" />
              </a>
              <a href="#">
                <img src={instagram} alt="Instagram" />
              </a>
              <a href="#">
                <img src={linkedIn} alt="LinkedIn" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
