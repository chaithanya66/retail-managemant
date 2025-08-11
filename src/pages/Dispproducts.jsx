import React, { useState, useEffect } from "react";
import { use } from "react";
import { useNavigate } from "react-router-dom";

function Dispproducts() {
  const userid = localStorage.getItem("userid");
  console.log(userid);
  const navigate = useNavigate();
  const [storeproducts, setstoreproducts] = useState(null);
  async function fetchproducts() {
    try {
      const response = await fetch("http://localhost:5001/auth/fetchproducts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userid,
        }),
      });
      const data = await response.json();
      console.log(data);
      setstoreproducts(data.data);
    } catch (error) {
      console.log(error);
    }
  }
  useEffect(() => {
    fetchproducts();
  }, []);
  function cddashboard() {
    navigate("/");
  }
  function fetchproductid(productid) {
    console.log(productid);
  }
  return (
    <>
      <nav className="navbar">
        <div>Logo</div>
        <ul>
          <li onClick={cddashboard}>Dashboard</li>
          <li>Products</li>
          <li>Customer</li>
        </ul>
        <div>Settings</div>
      </nav>
      <p>products</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 justify-items-center p-4">
        {storeproducts &&
          storeproducts.map((product) => (
            <div
              key={product.productid}
              className="bg-green-500 text-white p-4 rounded-lg shadow-md w-64 text-center hover:bg-blue-700 transition duration-300"
            >
              <h2 className="text-xl font-semibold mb-2">
                {product.productname}
              </h2>
              <hr></hr>
              <p className="text-lg">Price: ₹{product.price}</p>
              <p className="text-lg">Quantity: {product.quantity}</p>
              <p className="text-lg">Description:{product.description}</p>
              <button
                className="bg-red-600"
                onClick={() => fetchproductid(product.productid)}
              >
                Update
              </button>
            </div>
          ))}
      </div>
    </>
  );
}

export default Dispproducts;
