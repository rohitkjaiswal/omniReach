import { useState } from "react";
import { signInWithEmailAndPassword, sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../../firebaseConfig";
import { useNavigate, Link } from "react-router-dom";
import GoogleAuthButton from "./GoogleAuthButton";
import "./../../styles/auth.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/dashboard");
      toast.success("Login successful!", {
        position: 'top-right',
        autoClose: 5000,
        theme: 'colored'
      });
    } catch (err) {
      setError(err.message);
      toast.error("Login failed!", {
        position: 'top-right',
        autoClose: 5000,
        theme: 'colored'
      });
    }
  };

  const handleResetPassword = async () => {
    if (!email) return alert("Enter your email to reset password");
    await sendPasswordResetEmail(auth, email);
    alert("Password reset link sent to your email!");
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Welcome Back</h2>
        <p className="text-muted">Login to your messaging dashboard</p>
        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email address"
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
          {error && <p className="error-text">{error}</p>}
          <button type="submit" className="btn-primary">Login</button>
        </form>

        <button onClick={handleResetPassword} className="btn-link">
          Forgot password?
        </button>

        <GoogleAuthButton />

        <p className="switch-link">
          Don’t have an account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
