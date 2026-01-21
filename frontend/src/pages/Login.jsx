import api from "../api/axios";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("auth/login/", {
        email: e.target.email.value,
        password: e.target.password.value,
      });

      localStorage.setItem("token", res.data.access_token);
      navigate("/dashboard");
    } catch {
      alert("Invalid email or password");
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h1>Welcome to</h1>
        <h2>Task Management System</h2>

        <form onSubmit={handleLogin}>
          <input type="email" name="email" placeholder="Email" required />
          <input type="password" name="password" placeholder="Password" required />
          <button type="submit">Login</button>
        </form>

        <div className="switch">
          <a href="/register">Register</a>
        </div>
      </div>
    </div>
  );
};

export default Login;
