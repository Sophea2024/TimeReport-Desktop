import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";
import { useAuth } from "../../context/AuthContext";
import { login as loginService } from "../../services/auth/authService";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleLogin(e: React.FormEvent){
    e.preventDefault();

    if(loginService(username, password)){
      setError("");
      login(username);
      navigate("/");
    } else {
      setError("Benutzername oder Passwort ist falsch.");
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">

        <h1>TimeReport Desktop</h1>
        <p>Bitte melden Sie sich an.</p>

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Benutzername</label>
            <input 
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Benutzername"
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
            />
          </div>

          {error && (
            <p className="error">{error}</p>
          )}

          <button type="submit">
            Anmelden
          </button>
        </form>
      </div>      
    </div>
  );
}

export default Login;