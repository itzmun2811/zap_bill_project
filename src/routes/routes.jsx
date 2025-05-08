import { createBrowserRouter } from "react-router";


import Root from "../layouts/Root";
import Home from "../pages/Home";
import Bills from "../pages/Bills";
import Profile from "../pages/Profile";
import Register from "../components/Register";
import Login from "../components/Login";
import BillDetails from "../pages/BillDetails";
import PrivateRoute from "./PrivateRoute";
import UpdateProfile from "../pages/UpdateProfile";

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
      element:<PrivateRoute>
        <Bills></Bills>
      </PrivateRoute>,
      loader:()=> fetch("/bills.json")
    },
    {
      path:"/billDetails/:id",
      element:<PrivateRoute><BillDetails></BillDetails></PrivateRoute>,
      loader:()=> fetch("/bills.json")
    },
    {
      path:"/profile",
      element:<PrivateRoute><Profile></Profile></PrivateRoute>
    },
    {
      path:"/updateProfile",
      element:<PrivateRoute><UpdateProfile></UpdateProfile></PrivateRoute>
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
  