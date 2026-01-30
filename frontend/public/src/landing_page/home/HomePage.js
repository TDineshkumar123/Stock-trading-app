function HomePage() {
  return (
    <>
      <h1 style={{ color: "red" }}>HOME PAGE IS RENDERING</h1>
      <Navbar />
      <Hero />
      <Footer />
    </>
  );
}
import { useEffect, useState } from "react";
import React from "react";
import Hero from "./Hero";
import Awards from "./Awards";
import Stats from "./Stats";
import Pricing from "./Pricing";
import Education from "./Education";

import OpenAccount from "../OpenAccount";
import Navbar from "../Navbar";
import Footer from "../Footer";

function HomePage() {
  const [holdings, setHoldings] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3002/allHoldings")
      .then((res) => res.json())
      .then((data) => {
        console.log("Holdings:", data);
        setHoldings(data);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <>
      <Navbar />
      <Hero />
      <Awards />
      <Stats />
      <Pricing />
      <Education />

      {/* TEMP: show data to confirm backend works */}
      <div style={{ padding: "20px" }}>
        <h2>Holdings (from Backend)</h2>
        {holdings.map((item, index) => (
          <p key={index}>
            {item.name} — Qty: {item.qty}
          </p>
        ))}
      </div>

      <OpenAccount />
      <Footer />
    </>
  );
}

export default HomePage;