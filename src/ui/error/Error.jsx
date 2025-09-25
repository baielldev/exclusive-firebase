import React from "react";
import scss from "./error.module.scss";
import { Link } from "react-router-dom";

const Error = () => {
  return (
    <div className={scss.errorContainer}>
      <div className="container">
        <div class="center"></div>
        <div className={scss.error}>
          <h1>404 Not Found</h1>
          <p>Your visited page not found. You may go home page.</p>
          <Link to="/">
            <button>Back to home page</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Error;
