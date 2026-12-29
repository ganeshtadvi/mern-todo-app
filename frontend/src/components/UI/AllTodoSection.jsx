import "./AllTodoSection.css";
import Button from "@mui/material/Button";
import { useState } from "react";
import { FaListCheck } from "react-icons/fa6";

const AllTodo = () => {

    const [isActive,setIsActive]=useState("all")

  return (
    <div className="container">
      <header>
        <div className="heading">
          <span className="icon">
            <FaListCheck />
          </span>
          <h2>My Todos</h2>
        </div>
        <div className="header-input-container"><input placeholder="Search Todos"/></div>
        <div className="header-btn-container">
            <Button className={`${isActive==="all"?"activeBtn":""}`} onClick={()=>setIsActive("all")}>All</Button>
            <Button className={`${isActive==="completed"?"activeBtn":""}`} onClick={()=>setIsActive("completed")}>Completed</Button>
            <Button className={`${isActive==="pending"?"activeBtn":""}`} onClick={()=>setIsActive("pending")}>Pending</Button>
        </div>
      </header>
    </div>
  );
};

export default AllTodo;
