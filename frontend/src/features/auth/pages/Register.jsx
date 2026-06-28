import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

function Register() {

  const { loading, handleRegister, error, success } = useAuth();
  const navigate = useNavigate(); 

  const [username, setUsername] = useState("");  
  const [email, setEmail] = useState(""); 
  const [password, setPassword] = useState("");


  async function handleSubmit(e) {
    e.preventDefault();

    const res = await handleRegister(username, email, password);

    if (res) {
      navigate("/"); // only redirect if success
    }
  }

  return (
    <div className="register">
      <div className="register__container">
        <h2 className="register__title">Register</h2>

        {error && <p className="register__error">{error}</p>}
        {success && <p className="register__success">{success}</p>}

        <form onSubmit={handleSubmit} className="register__form">
          
          <input
            onChange={(e) => setUsername(e.target.value)}
            type="text"
            placeholder="Username"
            value={username}
          />

          <input
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder="Email"
            value={email}
          />

          <input
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder="Password"
            value={password}
          />

          <button type="submit" disabled={loading}>
            {loading ? "Registering..." : "Register"}
          </button>

        </form>

        <p className="login__text">
          Already have an account? <Link to="/login">Login</Link>
        </p>

      </div>
    </div>
  );
}

export default Register;