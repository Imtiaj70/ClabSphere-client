import React from 'react';
// import Forbidden from '../components/Forbidden/Forbidden';
import Loading from '../Pages/Loading';
import useAuth from '../hooks/useAuth';
import useRole from '../hooks/useRole';
import Forbiden from '../Pages/Home/Forbiden';

const ClubManagerRoute = ({ children }) => {
    const { loading } = useAuth();
    const { role, roleLoading } = useRole();

    if (loading || roleLoading) {
        return <Loading />;
    }

    // Allow roles: manager OR admin
    if (role !== 'clubManager' ) {
        return <Forbiden />;
    }

    return children;
};

export default ClubManagerRoute;
