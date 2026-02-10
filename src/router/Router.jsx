import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout";
import { Children } from "react";
import Home from "../Pages/Home/Home";
import Login from "../Pages/AuthPages/Login";
import Register from "../Pages/AuthPages/Register";
import Clubs from "../Pages/Clabs/Clubs";
import ClubsDetails from "../Pages/ClabsDetails/ClubsDetails";
import Events from "../Pages/Events/Events";
import EventDetails from "../Pages/Events/EventsDetails/EventsDetails";
// import PaymentResult from "../Pages/Payment/Payment";
import PrivateRoute from "./PrivateRoute";
import Pricing from "../Pages/Pricing/Pricing";
import DashBoard from "../layouts/DashBoard";
import Dashboardhome from "../Pages/Dashboard/Dashboard/Dashboardhome";
import AdminRoute from "./AdminRoute";
import Admin from "../Pages/Dashboard/Admin/Admin";
import ManageUsers from "../Pages/Dashboard/Admin/ManageUsers";
import ManageClubs from "../Pages/Dashboard/Admin/ManageClubs";
import Transactions from "../Pages/Dashboard/Admin/Transactions";
import ClubManagerRoute from "./ClubManagerRoute";
import ClubManager from "../Pages/ManagerClabs/ClubManager";
import MyClubs from "../Pages/ManagerClabs/MyClubs/MyClubs";
import EditClub from "../Pages/ManagerClabs/EditClub/EditClub";
import MemberClubs from "../Pages/ManagerClabs/Memberclubs/MemberClubs";
import EventsManagement from "../Pages/ManagerClabs/EventManagement/EventManagement";
import EditEvent from "../Pages/ManagerClabs/EditEvent/EditEvent";
import EventRegistrations from "../Pages/ManagerClabs/EventRegistrations/EventRegistrations";
import CreateEvent from "../Pages/ManagerClabs/CreateEvent/CreateEvent";
import CreateClub from "../Pages/ManagerClabs/CreateClub/CreateClub";
import MemberRoute from "./MemberRoute";
import MemberOverview from "../Pages/Member/MemberOverview/MemberOverview";
import MyClubsMember from "../Pages/Member/MyClubsMember/MyClubsMember";
import MyEventsMember from "../Pages/Member/MyEventsMember/MyEventsMember";
import PaymentHistory from "../Pages/Member/PaymentHistory/PaymentHistory";
import Payment from "../Pages/Payment/Payment";
import ClubMembershipPaymentSuccess from "../Pages/Payment/ClubMembershipPaymentSuccess";
import PaymentSuccess from "../Pages/Payment/PaymentSuccess";
import PaymentCancelled from "../Pages/Payment/PaymentCancelled";
import ErrorPage from "../Pages/ErrorPage/ErrorPage";
export const router = createBrowserRouter([
    {
        path: "/",
        Component: RootLayout,
        errorElement: <ErrorPage></ErrorPage>,
        children: [
            {
                index: true,
                Component: Home
            },
            {
                path: '/clubs',
                element: <Clubs></Clubs>
            },
            {
                path: '/clubs/:id',
                element: <ClubsDetails />,
            },
            {
                path: '/events',
                element: <Events />,
            },
            {
                path: '/events/:id',
                element: <EventDetails />,
            },
            {
                path: '/payment-success',
                element: <PrivateRoute><PaymentSuccess /></PrivateRoute>,
            },
            {
                path: '/club-membership-payment-success',
                element: <PrivateRoute><ClubMembershipPaymentSuccess /></PrivateRoute>,
            },
            {
                path: '/payment-cancelled',
                element: <PrivateRoute> <PaymentCancelled /></PrivateRoute>
            },
            {
                path: '/pricing',
                element: <Pricing />,
            },
        ]

    },
    {
        path: '/login',
        element: <Login></Login>,
    },
    {
        path: '/register',
        element: <Register></Register>
    },
    {
        path: '/*',
        element: <ErrorPage />,
    },
    {
        path: '/dashboard',
        element: <PrivateRoute><DashBoard></DashBoard></PrivateRoute>,
        children: [
            {
                index: true,
                element: <PrivateRoute>
                    <Dashboardhome></Dashboardhome>
                </PrivateRoute>
            },
            {
                path: 'payment',
                element: <Payment></Payment>
            },
            {
                path: 'admin',
                element: <AdminRoute><Admin></Admin></AdminRoute>
            },
            {
                path: 'admin/manage-users',
                element: <AdminRoute><ManageUsers></ManageUsers></AdminRoute>,
            },
            {
                path: 'admin/manage-clubs',
                element: <AdminRoute><ManageClubs></ManageClubs></AdminRoute>,
            },
            {
                path: 'admin/transactions',
                element: <AdminRoute><Transactions></Transactions></AdminRoute>,
            },
            {
                path: 'manager',
                element: <ClubManagerRoute><ClubManager></ClubManager></ClubManagerRoute>,
            },
            {
                path: 'manager/my-clubs',
                element: <ClubManagerRoute><MyClubs></MyClubs></ClubManagerRoute>,
            },
            {
                path: 'manager/my-clubs',
                element: <ClubManagerRoute><MyClubs></MyClubs></ClubManagerRoute>,
            },
            {
                path: 'manager/my-clubs/:id',
                element: <ClubManagerRoute><ClubsDetails /></ClubManagerRoute>,
            },
            {
                path: 'manager/my-clubs/:id/edit',
                element: <ClubManagerRoute><EditClub></EditClub></ClubManagerRoute>,
            },
            {
                path: 'manager/club-members',
                element: <ClubManagerRoute><MemberClubs></MemberClubs></ClubManagerRoute>,
            },
            {
                path: 'manager/events-management',
                element: <ClubManagerRoute><EventsManagement></EventsManagement></ClubManagerRoute>,
            },
            {
                path: 'manager/events-management/:id/edit',
                element: <ClubManagerRoute><EditEvent></EditEvent></ClubManagerRoute>,
            },
            {
                path: 'manager/event-registrations',
                element: <ClubManagerRoute><EventRegistrations></EventRegistrations></ClubManagerRoute>,
            },
            {
                path: '/dashboard/create-event',
                element: <ClubManagerRoute><CreateEvent></CreateEvent></ClubManagerRoute>,
            },
            {
                path: '/dashboard/create-club',
                element: <ClubManagerRoute><CreateClub></CreateClub></ClubManagerRoute>,
            },
            {
                path: 'member',
                element: <MemberRoute><MemberOverview /></MemberRoute>,
            },
            {
                path: 'member/my-clubs',
                element: <MemberRoute><MyClubsMember /></MemberRoute>,
            },
            //         {
            //             path: 'member/my-clubs',
            //             element: <MemberRoute><MyClubsMember /></MemberRoute>,
            //         },
            {
                path: 'member/my-clubs/:id',
                element: <MemberRoute><ClubsDetails /></MemberRoute>,
            },
            {
                path: 'member/my-events',
                element: <MemberRoute><MyEventsMember /></MemberRoute>,
            },
            {
                path: 'member/payment-history',
                element: <MemberRoute><PaymentHistory /></MemberRoute>,
            },

        ]
    }
   
])