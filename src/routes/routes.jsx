import { createBrowserRouter } from "react-router";


import Root from "../layouts/Root";
import Home from "../pages/Home";
import Bills from "../pages/Bills";
import Profile from "../pages/Profile";
import Register from "../components/Register";
import Login from "../components/Login";

export const router = createBrowserRouter([
    {
      path: "/",
      element: <Root></Root>,
      children:[{
        index:true,
        path:"/",
        element:<Home></Home>
      },
    {
      path:"/bills",
      element:<Bills></Bills>
    },
    {
      path:"/profile",
      element:<Profile></Profile>
    },
    {
      path:"/register",
      element:<Register></Register>

    },{
      path:'/login',
      element:<Login></Login>
    }
  
  
  ]
    },
  ]);
  