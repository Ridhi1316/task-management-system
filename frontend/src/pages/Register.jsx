import api from "../api/axios";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    const email = e.target.email.value;
    const password = e.target.password.value;
    const confirmPassword = e.target.confirm_password.value;

    // Email validation
    if (!email.endsWith("@gmail.com")) {
      alert("Only @gmail.com email addresses are allowed");
      return;
    }

    // Password match validation
    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      await api.post("auth/register/", {
        email,
        password,
        confirm_password: confirmPassword,
      });

      alert("Registration successful. Please login.");
      navigate("/login");
    } catch (err) {
      alert(
        err.response?.data?.error ||
        "Registration failed. Please try again."
      );
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card card">
        <h1>Welcome to</h1>
        <h2>Task Management System</h2>

        <form onSubmit={handleRegister}>
          <input
            type="email"
            name="email"
            placeholder="Email"
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            required
          />

          <input
            type="password"
            name="confirm_password"
            placeholder="Confirm Password"
            required
          />

          <button type="submit">Register</button>
        </form>

        <div className="switch">
          Already have an account?{" "}
          <span
            className="link"
            onClick={() => navigate("/login")}
          >
            Login
          </span>
        </div>
      </div>
    </div>
  );
};

export default Register;
