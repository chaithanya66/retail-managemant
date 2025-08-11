import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  const [productscount, setproductcount] = useState(null);

  const userid = localStorage.getItem("userid");
  console.log(userid);

  const fetchuser = async () => {
    try {
      const response = await fetch("http://localhost:5001/auth/home", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userid: userid,
        }),
      });
      const data = await response.json();
      console.log(data);
      let Total_products = data.total_products[0]?.total_product;
      console.log("total products", Total_products);
      setproductcount(Total_products);
    } catch (error) {
      console.log("fetching error", error);
    }
    // this is working code for the jwt verification
    // try {
    //   const token = localStorage.getItem("token"); // Assuming token is stored here
    //   const response = await fetch("http://localhost:5001/auth/home", {
    //     method: "GET",
    //     headers: {
    //       "Content-Type": "application/json",
    //       Authorization: `Bearer ${token}`,
    //     },
    //   });
    //   const data = await response.json();
    //   console.log(data);
    // } catch (error) {
    //   console.log("Fetch error:", error);
    // }
  };

  useEffect(() => {
    fetchuser();
  }, []);

  function adproducts() {
    navigate("/Addproducts");
  }

  function displayproducts() {
    navigate("/products");
  }

  return (
    <>
      <nav className="navbar">
        <div>Logo</div>
        <ul>
          <li>Dashboard</li>
          <li onClick={displayproducts}>Products</li>
          <li>Customer</li>
        </ul>
        <div>Settings</div>
      </nav>

      <div className="items-dashboard">
        <div className="products-container">
          <div className="products-header">
            <div className="prod-head">Total products</div>
            <span class="material-symbols-outlined">shopping_cart</span>
          </div>
          <div className="flex justify-start mt-5 ml-6 text-7xl">
            <p>
              {productscount !== null ? (
                <p className="">{productscount}</p>
              ) : (
                <p>loading...</p>
              )}
            </p>
          </div>
        </div>
        <div className="customer-container">
          <div className="customer-header">
            <div className="cust-head">Total Customer</div>
            <span class="material-symbols-outlined">group</span>
          </div>
        </div>
        <div className="debts-container">
          <div className="debts-header">
            <div>Pending Debts</div>
            <div className="debts-header-icon"></div>
          </div>
        </div>
        <div className="sales-container">
          <div className="sales-header">
            <div>Today's Sales</div>
            <div className="sales-header-icon"></div>
          </div>
        </div>
        <div>
          <div className="action-container">
            <div className="action-heading">Action</div>
            <div className="action-buttons">
              <button className="add-product-button" onClick={adproducts}>
                <span>+</span> Add new Product
              </button>
              <button className="customer-manage-button">
                <span class="material-symbols-outlined">group</span>
                Manage Customers
              </button>
              <button className="search-button">
                <span class="material-symbols-outlined">search</span>
                Search Products
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
