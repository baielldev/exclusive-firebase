import React, { useState } from "react";
import scss from "./admin.module.scss";
import { useProduct } from "../../context/ProductContext";

const AdminPage = () => {
  const { addProduct } = useProduct();
  const [value, setValue] = useState({
    image: "",
    name: "",
    price: "",
    image2: "",
    image3: "",
    image4: "",
    image5: "",
    descr: "",
    discount: "",
    category: "",
  });

  function handleInp(e) {
    let obj = { ...value, [e.target.name]: e.target.value };
    setValue(obj);
  }
  return (
    <div className={scss.adminContainer}>
      <div className="container">
        <div className={scss.admin}>
          <input
            name="image"
            placeholder="image"
            onChange={handleInp}
            type="text"
          />
          <input
            name="name"
            placeholder="name"
            onChange={handleInp}
            type="text"
          />
          <input
            name="price"
            placeholder="price"
            onChange={handleInp}
            type="text"
          />
          <input
            name="image2"
            placeholder="image2"
            onChange={handleInp}
            type="text"
          />
          <input
            name="image3"
            placeholder="image3"
            onChange={handleInp}
            type="text"
          />
          <input
            name="image4"
            placeholder="image4"
            onChange={handleInp}
            type="text"
          />
          <input
            name="image5"
            placeholder="image5"
            onChange={handleInp}
            type="text"
          />
          <input
            name="descr"
            placeholder="descr"
            onChange={handleInp}
            type="text"
          />
          <input
            name="discount"
            placeholder="discount"
            onChange={handleInp}
            type="text"
          />
          <input
            name="category"
            placeholder="category"
            onChange={handleInp}
            type="text"
          />
          <button onClick={() => addProduct(value)}>post</button>
        </div>
      </div>
    </div>
  );
};

export default AdminPage;
