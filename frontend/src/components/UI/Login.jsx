import { useState } from "react";
import { login } from "../../services/authService";
import { Link } from "react-router-dom";
import Button from "@mui/material/Button";
import { useContext } from "react";
import {AppContext} from '../../App'
import "./Login.css";
import { useNavigate } from "react-router-dom";
const LoginPage = () => {
  const [email, setMail] = useState("");
  const [password, setPassword] = useState("");
  const [loginErrorMsg, setLoginErrorMsg] = useState(null);

  const {loginDetails,setLoginDetails}=useContext(AppContext)
    
  const navigate=useNavigate()

  const submitCredentials = async (e) => {
    e.preventDefault();

    try {
      const credentials = { email, password };
      const response = await login(credentials);
      setLoginDetails(response)
      localStorage.setItem("loggedInUser",  JSON.stringify(response));
      navigate('/dashboard')
    } catch (err) {
      console.log("LOgin error",err);
      setTimeout(() => {
        setLoginErrorMsg(err.message || "Login failed");
      }, 500);
    }
  };

  return (
    <div className="form-container">
      <form onSubmit={submitCredentials}>
        {loginErrorMsg ? <h3>{loginErrorMsg}</h3> : null}
        <div className="form-input-container">
          <h1>Login</h1>
          <input
            onChange={({target}) => setMail(target.value)}
            type="text"
            placeholder="Email"
          />
          <input
            onChange={({target}) => setPassword(target.value)}
            type="text"
            placeholder="Password"
          />
          <Button type="submit">Login</Button>
          <Link className="signup-link" to="/signup">
            Dont Have an Account? SIGN UP Now!
          </Link>
        </div>
      </form>
    </div>
  );
};

export default LoginPage;
