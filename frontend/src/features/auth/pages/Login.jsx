import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

function Login() {
  const { loading, handleLogin, error } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      await handleLogin(email, password);
      navigate("/home"); // Navigate to Home after successful login
    } catch (err) {
      console.error(err);
      // Stay on the login page if login fails
    }
  }

  if (loading) {
    return <p>Loading...</p>;
  }

  return (
    <div className="login">
      <div className="login__container">
        <h2 className="login__title">Login</h2>

        {error && <p className="login__error">{error}</p>}

        <form onSubmit={handleSubmit} className="login__form">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="login__text">
          Don't have an account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;