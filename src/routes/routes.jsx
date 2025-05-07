import { createBrowserRouter } from "react-router";


import Root from "../layouts/Root";
import Home from "../pages/Home";
import Bills from "../pages/Bills";
import Profile from "../pages/Profile";
import Register from "../components/Register";
import Login from "../components/Login";
import BillDetails from "../pages/BillDetails";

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
      element:<Bills></Bills>,
      loader:()=> fetch("/bills.json")
    },
    {
      path:"/billDetails/:id",
      element:<BillDetails></BillDetails>,
      loader:()=> fetch("/bills.json")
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
  