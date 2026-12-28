
import { useState } from "react";
//import { signup } from "../../services/authService";
import { Link } from "react-router-dom";
import Button from '@mui/material/Button';
import './Signup.css'


const Signup=()=>{
     const [mail, setMail] = useState("");
  const [password, setPassword] = useState("");
  const [username,setUsername]=useState("")

  const submitCredentials=()=>{
    alert("Hello world")
  }
    return(
        <div className="form-container">
      <form onSubmit={submitCredentials}>
        
         <div className="form-input-container">
           <h1>Sign Up</h1>
         <input
          onChange={(target) => setMail(target.value)}
          type="text"
          placeholder="Email"
        />

         <input
          onChange={(target) => setUsername(target.value)}
          type="text"
          placeholder="Username"
        />

        <input
          onChange={(target) => setPassword(target.value)}
          type="text"
          placeholder="Password"
        />
        <Button type="submit">Sign Up</Button>
         <Link className="signup-link" to="/login">Already Have an Account, Login Now!</Link>
        </div>
       
      </form>
      
    </div>
    )
}

export default Signup