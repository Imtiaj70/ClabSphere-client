import React from 'react';
// import Forbidden from '../components/Forbidden/Forbidden';
import Loading from '../Pages/Loading';
import useAuth from '../hooks/useAuth';
import useRole from '../hooks/useRole';
import Forbiden from '../Pages/Home/Forbiden';


const AdminRoute = ({ children }) => {
    const { loading } = useAuth();
    const { role, roleLoading } = useRole()

    if (loading || roleLoading) {
        return <Loading></Loading>
    }

    if (role !== 'admin') {
        return <Forbiden></Forbiden>
    }

    return children;
};

export default AdminRoute;