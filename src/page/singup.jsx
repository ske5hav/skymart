
import React, { useContext, useState } from "react";
import "./Signup.css";
import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { mystore } from "../contex/Mystore";


const Signup = () => {

  const { data, setData } = useContext(mystore);
   
  console.log(data)
  // React Hook Form
  const {
    register,
    handleSubmit,
    reset,
    watch,
    trigger,
    formState: { errors }
  } = useForm();

  // Password value
  const password = watch("password");
  
  // Show / Hide Password
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const navigate = useNavigate();
   
  
  // Form Submit
const onSubmit = (sdata) => {
   let arr=[...data, sdata]
  setData(arr);
  
  alert("Registration successfully");
  localStorage.setItem("data",JSON.stringify(arr))
  reset();
};  
  return (
    <div className="signup-container">

      <div className="signup-card">

        {/* Header */}
        <div className="signup-header">
          <h1>Create Account</h1>
          <p>Sign up to get started</p>
        </div>

        {/* Signup Form */}
        <form onSubmit={handleSubmit(onSubmit)}>

          {/* Full Name */}
          <div className="signup-input">
            <label>Full Name</label>

            <input
              type="text"
              placeholder="Enter your name"
              {...register("name", {
                required: "Name is required"
              })}
            />

            <span className="error-text">
              {errors.name?.message}
            </span>
          </div>

          {/* Email */}
          <div className="signup-input">
            <label>Email Address</label>

            <input
              type="email"
              placeholder="Enter your email"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Please enter a valid email"
                }
              })}
            />

            <span className="error-text">
              {errors.email?.message}
            </span>
          </div>

          {/* Password */}
          <div className="signup-input">
            <label>Password</label>

            <div className="signup-password">

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter password"
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Minimum 6 characters required"
                  },
                  onChange: () => trigger("cnfpassword")
                })}
              />

              <span onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? "Hide" : "Show"}
              </span>

            </div>

            <span className="error-text">
              {errors.password?.message}
            </span>
          </div>

          {/* Confirm Password */}
          <div className="signup-input">
            <label>Confirm Password</label>

            <div className="signup-password">

              <input
                type={showConfirm ? "text" : "password"}
                placeholder="Confirm password"
                {...register("cnfpassword", {
                  required: "Confirm password is required",
                  validate: (value) =>
                    value === password || "Password does not match"
                })}
              />

              <span onClick={() => setShowConfirm(!showConfirm)}>
                {showConfirm ? "Hide" : "Show"}
              </span>

            </div>

            <span className="error-text">
              {errors.cnfpassword?.message}
            </span>
          </div>

          {/* Submit Button */}
          <button type="submit" className="signup-btn">
            Sign Up
          </button>

        </form>

        {/* Footer */}
        <div className="signup-footer">
          Already have an account?

          <button onClick={() => navigate("/")}>
            Login
          </button>
        </div>

      </div>

    </div>
  );
};

export default Signup;
