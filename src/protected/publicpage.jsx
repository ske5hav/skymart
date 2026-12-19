import React, { useContext ,Navigate} from 'react'
import { Outlet } from 'react-router'
import {mystore} from '../contex/Mystore.jsx'

const protectedES = () => {
    const user = localStorage.getItem("currentUser");
     
    console.log(user)
    if(user){
       return <Navigate to="/main"/> 
    }
    
    return <Outlet />
}

export default protectedES
