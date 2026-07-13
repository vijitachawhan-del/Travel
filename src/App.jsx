import React from "react";
import {BrowserRouter as Router, Routes, Route} from "react-router-dom";
import Navbar from "./Components/Navbar";
import Home from "./Components/Home";
import Booking from "./Components/Booking";
import Login from "./Components/Login";
import Signup from "./Components/Signup";
import Footer from "./Components/Footer";
function App() {
  return (
    <Router>
      <Navbar />
       <Routes>
         <Route path="/" element={<Home />} /> 
         <Route path="/booking" element={<Booking />} />  
         <Route path="/login" element={<Login />} /> 
         <Route path="/signup" element={<Signup/>} /> 
         </Routes>
         <Footer/>
    </Router>

  );
}

export default App;