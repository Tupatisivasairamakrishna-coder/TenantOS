
import React, { useState } from "react";
import "./App.css";

function App() {
  const [activeForm, setActiveForm] = useState(null);

  const openForm = (form) => setActiveForm(form);
  const closeForms = () => setActiveForm(null); 

  function signupUser(event) {
    event.preventDefault();

    const inputs = event.target.querySelectorAll("input");
    const password = inputs[2].value;
    const confirmPassword = inputs[3].value;

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    alert("Sign up form submitted successfully!");
    closeForms();
  }

  function loginUser(event) {
    event.preventDefault();
    alert("Login form submitted!");
    closeForms();
  }

  return (
    <div className="app">
      <nav className="navbar">
        <div className="logo">TenantOS</div>

        <div className="nav-links">
          <a href="#home" onClick={closeForms}>Home</a>
          <a href="#login" onClick={() => openForm("login")}>Login</a>
          <a href="#signup" onClick={() => openForm("signup")}>Sign Up</a>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <h1>Welcome To <span>TenantOS</span></h1>
          <p>Build Your Future With Smart Technology.</p>

          <button onClick={() => openForm("signup")}>
            Get Started
          </button>

          <button onClick={() => openForm("login")}>
            Sign In
          </button>
        </div>
      </section>

      {activeForm === "login" && (
        <div className="form-container" onClick={closeForms}>
          <div className="form-box" onClick={(e) => e.stopPropagation()}>
            <span className="close" onClick={closeForms}>&times;</span>

            <h2>Welcome Back!</h2>

            <form onSubmit={loginUser}>
              <input type="email" placeholder="Enter Email Address" required />
              <input type="password" placeholder="Password" required />
              <button type="submit">Login</button>
            </form>

            <p>
              New user?{" "}
              <a onClick={() => openForm("signup")}>Create Account</a>
            </p>
          </div>
        </div>
      )}

      {activeForm === "signup" && (
        <div className="form-container" onClick={closeForms}>
          <div className="form-box" onClick={(e) => e.stopPropagation()}>
            <span className="close" onClick={closeForms}>&times;</span>

            <h2>Create Account</h2>

            <form onSubmit={signupUser}>
              <input type="text" placeholder="Enter Full Name" required />
              <input type="email" placeholder="Enter Email Address" required />
              <input type="password" placeholder="Create Password" minLength="6" required />
              <input type="password" placeholder="Confirm Password" minLength="6" required />
              <button type="submit">Sign Up</button>
            </form>

            <p>
              Already registered?{" "}
              <a onClick={() => openForm("login")}>Sign In</a>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
