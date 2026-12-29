import "./Dashboard.css";
import tickmark from "../../assets/tickmark.png";
import Button from "@mui/material/Button";
import { IoHome } from "react-icons/io5";
import { FcTodoList } from "react-icons/fc";
import { IoStatsChartOutline } from "react-icons/io5";
import { IoLogOutOutline } from "react-icons/io5";
import { IoMdSettings } from "react-icons/io";
import { IoNotificationsCircle } from "react-icons/io5";
import { FaAngleDoubleLeft } from "react-icons/fa";
import { GoChecklist } from "react-icons/go";
import { MdOutlineDone } from "react-icons/md";
import { BsCalendarDateFill } from "react-icons/bs";
import { FaRegClock } from "react-icons/fa6";
import { IoMdAddCircle } from "react-icons/io";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import { IoIosSend } from "react-icons/io";

import AllTodo from "../UI/AllTodoSection";
import { useState } from "react";

const profileImg =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRi8eb2Hs8re8NklLu1QS7piLLDmIhXPxVthSuNToUkzc1HseQfW5qh2UGp-RB1ljyDR9oomKKhaxkzT0-Ycal8NbnvDpPCmErV8pHNmdCt&s=10";

const Dashboard = () => {
  const [isActiveTab, setActiveTab] = useState("dashboard");
  const today = new Date().toISOString().split("T")[0];
  const [date, setDate] = useState(today);
  const sidebarTabs = [
    { id: "dashboard", label: "Dashboard", icon: <IoHome /> },
    { id: "todos", label: "My Todos", icon: <FcTodoList /> },
    { id: "stats", label: "Statistics", icon: <IoStatsChartOutline /> },
    { id: "settings", label: "Settings", icon: <IoMdSettings /> },
  ];

  return (
    <div className="dashboard-container">
      <div className="dashboard-sidebar-wrapper">
        <div className="sidebar-container">
          <div className="sidebar-brand">
            <img className="sidebar-tickmark-img" src={tickmark} alt="" />{" "}
            <h2>Todo App</h2>
          </div>
          <div className="sidebar-list-items">
            <ul>
              {sidebarTabs.map((tab) => {
                console.log(isActiveTab === tab.id, tab.id);
                return (
                  <li>
                    <Button
                      className={`sidebar-btn ${isActiveTab === tab.id ? "activeTab" : ""}`}
                    >
                      <span className="icon">{tab.icon}</span>
                      <span>{tab.label}</span>
                    </Button>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="sidebar-logout-containter">
            <Button className="sidebar-btn">
              <span className="icon">
                <IoLogOutOutline />
              </span>
              <span>Logout</span>
            </Button>
          </div>

          <div className="sidebar-footer">
            <Button>
              <span className="icon">
                <FaAngleDoubleLeft />
              </span>
              <span className="footer-text">Collapse</span>
            </Button>
          </div>
        </div>
      </div>
      <div className="dashboard-content">
        <header className="dashboard-header">
          <div className="header-greeting-section">
            <h1>Hello, Ganesh!</h1>
            <p>Let's get things done today 🚀</p>
          </div>

          <div className="header-login-details">
            <div className="notification-icon">
              <Button>
                <span className="icon">
                  <IoNotificationsCircle />
                </span>
              </Button>
            </div>

            <div className="login-details-container">
              <div className="profile-image-container">
                <img src={profileImg} alt="Ganesh Tadvi" />
              </div>
              <h4>Ganesh Tadvi</h4>
            </div>
          </div>
        </header>
        <div className="dashboard-content-container">
          <div className="stats-card-container">
            <div className="card total-todo-stats">
              <div className="stats-icon-container">
                <span className="stats-icon">
                  <GoChecklist />
                </span>
              </div>
              <div className="stats-container ">
                <p className="total-stats-count">13</p>
                <p className="stats-heading">total todos</p>
              </div>
            </div>
            <div className="card total-completed-stats">
              <div className="stats-icon-container">
                <span className="stats-icon">
                  <MdOutlineDone />
                </span>
              </div>
              <div className="stats-container ">
                <p className="total-stats-count">9</p>
                <p className="stats-heading">Completed</p>
              </div>
            </div>
            <div className="card total-pending-stats">
              <div className="stats-icon-container">
                <span className="stats-icon">
                  <FaRegClock />
                </span>
              </div>
              <div className="stats-container ">
                <p className="total-stats-count">4</p>
                <p className="stats-heading">Pending</p>
              </div>
            </div>
            <div className="card date-container">
              <div className="stats-icon-container">
                <span className="stats-icon">
                  <BsCalendarDateFill />
                </span>
              </div>
              <div className="stats-container ">
                <p className="date">
                  {new Date().toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </p>
                <p className="stats-heading">Today</p>
              </div>
            </div>
          </div>
          <div className="todo-content-container">
            <div className="add-todo-container">
              <div className="add-todo-input-container">
                <div className="add-todo-heading">
                  <p>
                    <span>
                      <IoMdAddCircle />
                    </span>
                    Add a New Todo
                  </p>
                </div>
                <div className="add-todo-input-form">
                  <form action="">
                    <input
                      className="add-todo-inputbox"
                      type="text"
                      placeholder="what do you want to do?"
                    />
                    <Select
                      name="priority-level"
                      className="form-select-tag"
                      id="new-todo-priority"
                    >
                      <MenuItem defaultValue={true} value="">
                        <em>Priority</em>
                      </MenuItem>
                      <MenuItem value={10}>Medium</MenuItem>
                      <MenuItem value={20}>High</MenuItem>
                      <MenuItem value={30}>Low</MenuItem>
                    </Select>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="add-todo-date-input"
                    />
                    <Button type="submit" className="add-todo-submit-btn">
                      <span className="icon">
                        <IoIosSend />
                      </span>
                     Add
                    </Button>
                  </form>
                </div>
              </div>
              <div className="all-todo-list-container">
                   <AllTodo/>
              </div>
            </div>
            <div></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
