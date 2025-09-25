import React, { useState } from "react";
import scss from "./login.module.scss";
import sideImg from "../../assets/Side Image.svg";
import { useProduct } from "../../context/ProductContext";

const Login = () => {
  const { loginUser } = useProduct();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  return (
    <div className={scss.singUPContainer}>
      <div className="container">
        <div className={scss.singUp}>
          <img src={sideImg} alt="side" />
          <div className={scss.singUp_text}>
            <h1>Log in to Exclusive</h1>
            <p>Enter your details below</p>
            <input
              onChange={(e) => setEmail(e.target.value)}
              type="text"
              placeholder="Email or Phone Number"
            />
            <input
              onChange={(e) => setPassword(e.target.value)}
              type="text"
              placeholder="Password"
            />
            <div className={scss.btn_login}>
              <button onClick={() => loginUser(email, password)}>Log In</button>
              <a href="https://www.htc.com/cis/support/htc-desire-530/faq/GUID-31E763ED-7A0C-468C-B238-E181B23FDD3B.html.html#:~:text=%D0%95%D1%81%D0%BB%D0%B8%20%D0%B2%D1%8B%20%D0%B7%D0%B0%D0%B1%D1%8B%D0%BB%D0%B8%20%D0%BF%D0%B0%D1%80%D0%BE%D0%BB%D1%8C%20%D1%81%D0%B2%D0%BE%D0%B5%D0%B9,%D1%8D%D0%BA%D1%80%D0%B0%D0%BD%D0%B5%2C%20%D1%87%D1%82%D0%BE%D0%B1%D1%8B%20%D0%B2%D0%BE%D1%81%D1%81%D1%82%D0%B0%D0%BD%D0%BE%D0%B2%D0%B8%D1%82%D1%8C%20%D1%81%D0%B2%D0%BE%D0%B9%20%D0%BF%D0%B0%D1%80%D0%BE%D0%BB%D1%8C.">
                Forget Password?
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
