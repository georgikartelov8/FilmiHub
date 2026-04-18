import "./Form.scss";
import { Link, useNavigate } from "react-router-dom";
import { useState, useContext } from "react";
import { UserContext } from "../App";

const Login = function () {
  const { setUser } = useContext(UserContext);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isError, setIsError] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const navigete = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        `http://localhost:8000/users?username=${username}&password=${password}`,
      );

      const user = await response.json();

      if (user.length > 0) {
        setUser(user[0].username);
        setIsError(false);
        setIsSuccess(true);
        setTimeout(() => navigete("/homepagemovies"), 3500);
      } else {
        setIsError(true);
      }
    } catch (error) {
      console.error("Login error:", error);
    }
  };

  return (
    <div className="formContainer">
      <h2>
        {isSuccess
          ? "Welcome back!  Redirecting you..."
          : "LOGIN TO YOUR ACCOUNT"}
      </h2>
      <form className="form" onSubmit={handleLogin} action="">
        <input
          className={isError ? "input-error" : ""}
          placeholder="Username"
          value={username}
          onChange={(e) => {
            setUsername(e.target.value);
            setIsError(false);
          }}
          required
          type="text"
        />
        <input
          className={isError ? "input-error" : ""}
          placeholder="Password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            setIsError(false);
          }}
          required
          type="password"
        />
        <button type="submit">LOG IN </button>
        <p>
          Don't have an account? <Link to="/signup"> Sign up</Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
