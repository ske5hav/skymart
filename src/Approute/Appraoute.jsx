import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Navbar from '../componant/Navbar'
import Home from '../page/Home.jsx'
import User from '../page/Cart.jsx'
import Product from '../page/product.jsx'
import Mainpage from "../layout/Mainpage.jsx";
import Authlayout from "../layout/Authlayout.jsx";
import Login from "../page/Login.jsx";
import Signup from "../page/singup.jsx";
import Protected from "../protected/protected.jsx"
import Public from "../protected/publicpage.jsx"
import "./Authlayout.css";
import Cart from "../page/Cart.jsx";

const route = createBrowserRouter([
    {
        path:"/main",
        element:<Protected/>,
        children:[
        {
          path:"",
          element:<Mainpage />,
          children:[
            {
                path:"",
                element:<Home/>
            },
            {
                path:"cart",
                element:<Cart/>
            },
            {
                path:"product",
                element:<Product />
            },
        
        
        ]
    }
    ] 
    },
    {
        path:"/",
        element:<Public/>,
        children:[
            {
            path:"",
            element:<Authlayout/>,
            children:[
            {
                path:"",
                element:<Login/>
            },
            {
                path:"singup",
                element:<Signup/>
            }
        ]
    }
        ]
    }
])
function Approuter(){
    return <RouterProvider router={route}/>
}

export default Approuter 
