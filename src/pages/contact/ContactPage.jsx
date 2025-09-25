import React from "react";
import scss from "./contactPage.module.scss";
import phone from "../../assets/phone.svg";

const ContactPage = () => {
  return (
    <div className={scss.contactContainer}>
      <div className="container">
        <div className={scss.contactTop}>
          <p>Home / Contact</p>
        </div>
        <div className={scss.mainContent}>
          <div className={scss.contactContent}>
            <div className={scss.contactInfo}>
              <div className={scss.icon}>
                <div className={scss.icons}>
                  <img src={phone} alt="" />
                </div>
                <h5>Call To Us</h5>
              </div>
              <p>We are available 24/7, 7 days a week.</p>
              <p>Phone: +8801611112222</p>
            </div>
            <div className={scss.contactInfo}>
              <div className={scss.icon}>
                <div className={scss.icons}>
                  <img src={phone} alt="" />
                </div>
                <h5>Write To US</h5>
              </div>
              <p>
                Fill out our form and we will contact <br /> you within 24
                hours.
              </p>
              <p>Emails: customer@exclusive.com</p>
              <p>Emails: support@exclusive.com</p>
            </div>
          </div>
          <div className={scss.infoBox}>
            <div className={scss.box}>
              <div className={scss.inputs}>
                <input type="text" placeholder="Your Name *" />
                <input type="text" placeholder="Your Email *" />
                <input type="text" placeholder="Your Phone *" />
              </div>
              <textarea placeholder="Your Message"></textarea>
              <div className={scss.btn}>
                <button>Send Massage</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
