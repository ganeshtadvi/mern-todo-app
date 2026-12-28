import "./Navbar.css";
import Button from "@mui/material/Button";
import { Link } from "react-router-dom";

import { AppContext } from "../../App";
import { useContext } from "react";


const Navbar = () => {

    const {loginDetails}=useContext(AppContext)

  return (
    <nav>
      <Link to="/" className="homepage-link">
        <div>To-Do App</div>
      </Link>
      <div className="navlinks">
        <ul>
          <li>Home</li>
          <li>Features</li>
          <li>Pricing</li>
          <li>How it Works?</li>
        </ul>
      </div>
      {loginDetails ? (
        <div>
          <h5>{(loginDetails?.name)}</h5>
        </div>
      ) : (
        <div>
          <Button>Login</Button>
          <Button>Sign-in</Button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
