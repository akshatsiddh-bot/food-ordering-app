import React, { useState } from "react";
import Navbar from "./components/Navbar";
import { Routes, Route } from "react-router";
import Home from "./pages/Home";
import Footer from "./components/Footer";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Cart from "./pages/Cart";
import PlaceOrder from "./pages/PlaceOrder";
import AdminNavbar from "./components/AdminNavbar";

const App = () => {
  const [user, setUser] = useState(null);
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [userRole, setUserRole] = useState(localStorage.getItem("userRole"));

  return (
    <>
      {showLogin && (
        <Login
          setUser={setUser}
          setUserRole={setUserRole}
          closeLogin={() => setShowLogin(false)}
          openSignup={() => {
            setShowLogin(false);
            setShowSignup(true);
          }}
        />
      )}
      {showSignup && (
        <Signup
          setUser={setUser}
          setUserRole={setUserRole}
          closeSignup={() => setShowSignup(false)}
          openLogin={() => {
            setShowSignup(false);
            setShowLogin(true);
          }}
        />
      )}
      <div>
        {userRole === "admin" ? (
          <AdminNavbar setUser={setUser} setUserRole={setUserRole} />
        ) : (
          <div>
            <Navbar openLogin={() => setShowLogin(true)} setUser={setUser} />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/place-order" element={<PlaceOrder />} />
              <Route path="/admin" element={<Home />} />
            </Routes>
            {userRole !== "admin" && <Footer />}
          </div>
        )}
      </div>
    </>
  );
};

export default App;
