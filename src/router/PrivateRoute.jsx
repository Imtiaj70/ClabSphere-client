import React, { useContext } from 'react';
import { Navigate, useLocation } from 'react-router';
import { AuthContext } from '../context/AuthContext';
import Loading from '../Pages/Loading';


const PrivateRoute = ({children}) => {
    const {user, loading} = useContext(AuthContext);
    const location = useLocation();
    // console.log(location);



    if(loading){
        return <Loading/>;
    }
    if(!user){
        return <Navigate to={"/login"} state={location.pathname}></Navigate>
    }
    return children;
};

export default PrivateRoute;