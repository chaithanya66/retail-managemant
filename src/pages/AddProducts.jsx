import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AddProducts() {
  const userid = localStorage.getItem("userid");
  console.log(userid);
  const navigate = useNavigate();
  const [productname, setproductname] = useState("");
  const [quantity, setquantity] = useState();
  const [price, setprice] = useState();
  const [description, setdescription] = useState("");
  const [loading, setLoading] = useState(false);

  function storename(e) {
    setproductname(e.target.value);
  }

  const storeprice = (e) => {
    setprice(e.target.value);
  };

  function storequantity(e) {
    setquantity(e.target.value);
  }

  const storedescription = (e) => {
    setdescription(e.target.value);
  };

  async function handleclick(e) {
    e.preventDefault();
    setLoading(true);
    if (
      productname.trim() === "" ||
      price === "" ||
      isNaN(price) ||
      Number(price) <= 0 ||
      quantity.trim() === ""
    ) {
      alert("Inputs are required");
      setLoading(false);
      return;
    }
    console.log("name: ", productname);
    console.log("price: ", price);
    console.log("quantity: ", quantity);
    console.log("description: ", description);

    try {
      const response = await axios.post("http://localhost:5001/auth/products", {
        userid,
        productname,
        price,
        quantity,
        description,
      });
      console.log(response.status);
      console.log(response);
      console.log(response.data);
      console.log(response.data.Total_products);
      const products_count = response.data.Total_products;
      if (Array.isArray(products_count)) {
        const flat_products = products_count.flat();
        flat_products.forEach((items) => {
          console.log(items.total_product);
        });
      } else {
        console.log(
          "total products is not returning as array: ",
          products_count
        );
      }
      setLoading(false);
      if (response.status == 200) {
        navigate("/");
      }
    } catch (error) {
      console.log("api error", error);
    }
  }
  function movetodashboard() {
    navigate("/");
  }

  return (
    <>
      <nav className="navbar">
        <div>Logo</div>
        <ul>
          <li onClick={movetodashboard}>Dashboard</li>
          <li>Products</li>
          <li>Customer</li>
        </ul>
        <div>Settings</div>
      </nav>
      <div className="add-products-constainer">
        <div className="flex justify-center text-blue-500 text-2xl">
          Add products
        </div>
        <input
          type="text"
          placeholder="Enter product name"
          value={productname}
          required
          className="product-name"
          onChange={storename}
        />
        <br />
        <input
          type="number"
          value={price}
          placeholder="Enter Price"
          className="price-name"
          onChange={storeprice}
        />
        <br />
        <input
          type="text"
          value={quantity}
          placeholder="Enter Quantity"
          className="quantity-name"
          onChange={storequantity}
        />
        <br />
        <textarea
          value={description}
          placeholder="Description"
          className="description-name"
          onChange={storedescription}
        ></textarea>
        <br />
        <button className="add-products-submit" onClick={handleclick}>
          Submit{""} {loading && <div className="spinner"></div>}
        </button>
      </div>
    </>
  );
}

export default AddProducts;
