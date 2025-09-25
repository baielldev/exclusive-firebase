import React, { useState } from "react";
import scss from "./signUp.module.scss";
import sideImg from "../../assets/Side Image.svg";
import iconGoogle from "../../assets/Icon-Google.svg";
import { Link } from "react-router-dom";
import { useProduct } from "../../context/ProductContext";
// import { Alert } from "@mui/material";
// import "bootstrap/dist/css/bootstrap.min.css";
// import { Col, Form, InputGroup, Row } from "react-bootstrap";
// import { Button } from "bootstrap";

const SignUp = () => {
  const { signInWithGoogle, error, register } = useProduct();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [validated, setValidated] = useState(false);

  const handleSubmit = (event) => {
    const form = event.currentTarget;
    if (form.checkValidity() === false) {
      event.preventDefault();
      event.stopPropagation();
    }

    setValidated(true);
  };

  const handleRegister = () => {
    register(name, email, password);
    setName("");
    setEmail("");
    setPassword("");
  };

  return (
    <div className={scss.singUPContainer}>
      <div className="container">
        <div className={scss.singUp}>
          <img src={sideImg} alt="side" />
          <div className={scss.singUp_text}>
            {/* {error && <Alert severity="error">{error}</Alert>} */}
            <h1>Create an account</h1>
            <p>Enter your details below</p>
            <input
              onChange={(e) => setName(e.target.value)}
              type="text"
              value={name}
              placeholder="Name"
            />
            <input
              onChange={(e) => setEmail(e.target.value)}
              type="text"
              value={email}
              placeholder="Email or Phone Number"
            />
            <input
              onChange={(e) => setPassword(e.target.value)}
              type="text"
              value={password}
              placeholder="Password"
            />
            {/* <Form noValidate validated={validated} onSubmit={handleSubmit}>
              <Form.Group as={Col} md="4" controlId="validationCustom01">
                <Form.Label>Name</Form.Label>
                <Form.Control required type="text" placeholder="Name" />
                <Form.Control.Feedback>Looks good!</Form.Control.Feedback>
              </Form.Group>

              <Form.Group as={Col} md="4" controlId="validationCustom02">
                <Form.Label>Email</Form.Label>
                <Form.Control required type="text" placeholder="Email" />
                <Form.Control.Feedback>Looks good!</Form.Control.Feedback>
              </Form.Group>

              <Form.Group as={Col} md="4" controlId="validationCustom02">
                <Form.Label>Password</Form.Label>
                <Form.Control required type="text" placeholder="Password" />
                <Form.Control.Feedback>Looks good!</Form.Control.Feedback>
              </Form.Group>
            </Form> */}

            <button onClick={() => handleRegister()}>Create Account</button>
            <button
              onClick={() => signInWithGoogle()}
              className={scss.google_btn}
            >
              <img src={iconGoogle} alt="google" />
              Sign up with Google
            </button>
            <div className={scss.login}>
              <p>Already have account?</p>
              <Link to="/login">
                <a href="#">Log in</a>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
