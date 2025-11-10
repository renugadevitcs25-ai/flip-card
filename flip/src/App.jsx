import React from "react";
import { Route , Routes  } from "react-router-dom";
import Home from "./Components/Home.jsx";
import ProductPage from "./Components/ProductPage.jsx";

function App() {
  return (
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:name" element={<ProductPage />} />
      </Routes>
     
   
  );
}

export default App;