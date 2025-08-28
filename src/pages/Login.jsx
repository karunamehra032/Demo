import { useState } from "react";
import "../pages/login.css";

export default function Login() {
  const [formdata, setformdata] = useState({
    name: "",
    email: "",
    password: "",
    confirmpassword: "",
  });

  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    let newErrors = {};

    // Regex rules
    const nameRegex = /^[A-Za-z]{1,50}$/; 
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; 
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    // Name validation
    if (!formdata.name) {
      newErrors.name = "Name is required";
    } else if (!nameRegex.test(formdata.name)) {
      newErrors.name = "Name must contain only alphabets and less than 50 characters";
    }

    // Email validation
    if (!formdata.email) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(formdata.email)) {
      console.log("error message");
      newErrors.email = "Enter valid email eg.abc@gmail.com  ";
    }

    // Password validation
    if (!formdata.password) {
      newErrors.password = "Password is required";
    } else if (!passwordRegex.test(formdata.password)) {
      newErrors.password =
        "Password must be at least 8 characters, include uppercase, lowercase, number and special character";
    }

    // Confirm Password
    if (!formdata.confirmpassword) {
      newErrors.confirmpassword = "Confirm password is required";
    } else if (formdata.password !== formdata.confirmpassword) {
      newErrors.confirmpassword = "Passwords do not match";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      console.log("Form submitted successfully:", formdata);
      alert("Form submitted successfully!");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setformdata({
      ...formdata,
      [name]: value,
    });
  };

  return (
    <div>
      {formdata.confirmpassword}
      <form className="form" onSubmit={handleSubmit}>
        <div>
          <label> Name:</label>
          <input
            type="text"
            name="name"
            value={formdata.name}
            placeholder="Enter your name"
            onChange={handleChange}
          />
          {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
        </div>

        <div>
          <label> Email:</label>
          <input
            type="text"
            name="email"
            value={formdata.email}
            placeholder="Enter your Email"
            onChange={handleChange}
          />
          {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
        </div>

        <div>
          <label> Password:</label>
          <input
            type="password"
            name="password"
            value={formdata.password}
            placeholder="Enter your password"
            onChange={handleChange}
          />
          {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}
        </div>

        <div>
          <label> Confirm Password:</label>
          <input
            type="password"
            name="confirmpassword"
            value={formdata.confirmpassword}
            placeholder="Confirm your password"
            onChange={handleChange}
          />
          {errors.confirmpassword && (
            <p className="text-red-500 text-sm">{errors.confirmpassword}</p>
          )}
        </div>

        <div>
          <button type="submit">Submit</button>
        </div>
      </form>
    </div>
  );
}
