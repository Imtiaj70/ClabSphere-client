import React from 'react';
// import Forbidden from '../components/Forbidden/Forbidden';
import Loading from '../Pages/Loading';
import useAuth from '../hooks/useAuth';
import useRole from '../hooks/useRole';
import Forbiden from '../Pages/Home/Forbiden';

const MemberRoute = ({ children }) => {
    const { loading } = useAuth();
    const { role, roleLoading } = useRole();

    if (loading || roleLoading) {
        return <Loading />;
    }

    if (role !== 'member') {
        return <Forbiden />;
    }

    return children;
};

export default MemberRoute;
