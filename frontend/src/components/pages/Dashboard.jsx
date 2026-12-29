import "./Dashboard.css";
import tickmark from "../../assets/tickmark.png";
import Button from "@mui/material/Button";
import { IoHome } from "react-icons/io5";
import { FcTodoList } from "react-icons/fc";
import { IoStatsChartOutline } from "react-icons/io5";
import { IoLogOutOutline } from "react-icons/io5";
import { IoMdSettings } from "react-icons/io";
3;
import { FaAngleDoubleLeft } from "react-icons/fa";
import { useState } from "react";
const Dashboard = () => {
  const [isActiveTab, setActiveTab] = useState("dashboard");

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
            <h1>Hello Ganesh!</h1>
            <p>Let's get things done today 🚀</p>
          </div>
          <div className="header-login-details"></div>
        </header>
        <div className="content"></div>
      </div>
    </div>
  );
};

export default Dashboard;
