
import React, { useState, useContext } from "react";
import "./Login.css";
import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { mystore } from "../contex/Mystore";
import { toast } from "react-toastify";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  
  const { data, setCurrentUser ,currentUser } = useContext(mystore);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm();
  

  let navigate = useNavigate();

  const onSubmit = (sdata) => {
  console.log("Login Data:", sdata);
  console.log("Registered Users:", data);

  const user = data.find((val) =>
    val.email === sdata.email &&
    val.password === sdata.password
  );

  if (!user) {
    toast.error("nvalid email or password")
  
} else {
  setCurrentUser(user);
  localStorage.setItem("currentUser",JSON.stringify(user))
  toast.success("Login successfully")

  reset();
  navigate("/main");
}
};

  return (
    <div className="login-container">

      <div className="login-card">

        <div className="login-header">
          <h1>Welcome Back!</h1>
          <p>Please login to your account</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>

          <div className="input-group">
            <label>Email Address</label>

            <input
              {...register("email", {
                required: "Enter the email",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Please enter a valid email"
                }
              })}
              type="email"
              placeholder="Enter your email"
            />

            <span className="error-text">
              {errors.email?.message}
            </span>
          </div>

          <div className="input-group">
            <label>Password</label>

            <div className="password-box">

              <input
                {...register("password", {
                  required: "Enter the password",
                  minLength: {
                    value: 6,
                    message: "Minimum 6 characters required"
                  }
                })}
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
              />

              <span onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? "Hide" : "Show"}
              </span>

            </div>

            <span className="error-text">
              {errors.password?.message}
            </span>
          </div>

          <div className="login-options">
            <label>
              <input
                type="checkbox"
                {...register("rememberMe")}
              />
              Remember me
            </label>
          </div>

          <button type="submit" className="login-btn">
            Login
          </button>

        </form>

        <div className="signup-text">
          Don't have an account?

          <button onClick={() => navigate("/singup")}>
            Sign Up
          </button>
        </div>

      </div>

    </div>
  );
};

export default Login;
