import { children, useEffect, useState } from "react";
import AppLayout from "./components/Layout/AppLayout";
import AddTodo from "./components/UI/AddTodo";
import Dashboard from "./components/pages/Dashboard";
import "./App.css";
import { createBrowserRouter, Route, RouterProvider } from "react-router-dom";
import Home from "./components/pages/Home";
import LoginPage from "./components/UI/Login";
import Signup from "./components/UI/Signup";
import { createContext } from "react";




export const AppContext = createContext();

function App() {

  const [loginDetails,setLoginDetails]=useState(null)

  const AppContextProvider = ({ children }) => {
  return <AppContext value={{loginDetails,setLoginDetails}}>{children}</AppContext>;
};

useEffect(()=>{
const findLoggedInUser=localStorage.getItem("loggedInUser")
if(findLoggedInUser){
  setLoginDetails(JSON.parse(findLoggedInUser))
}
},[])

  const router = createBrowserRouter([
    {
      path: "/",
      element: <AppLayout />,
      children: [
        {
          path: "/",
          element: <Home />,
        },
        
        {
          path: "/login",
          element: <LoginPage />,
        },
        {
          path: "/signup",
          element: <Signup />,
        },
      ],
    },
    {
      path:"/dashboard",
      element:<Dashboard/>
    }
  ]);

  return (
    <AppContextProvider>
      <RouterProvider router={router} />
    </AppContextProvider>
  );
}

export default App;
