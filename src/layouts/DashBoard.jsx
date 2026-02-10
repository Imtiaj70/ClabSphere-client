// Dashboard.jsx
import React from 'react';
import { Link, Outlet } from 'react-router';
import { 
    FaBuilding, FaClipboardList, FaMoneyBillWave, FaUsers, 
    FaUserShield, FaUserTie, FaUserFriends, FaCalendarAlt, FaMoneyCheckAlt, FaHome, FaCog 
} from 'react-icons/fa';

import Logo from '../Pages/Shared/Logo';
import useRole from '../hooks/useRole';

const DashBoard = () => {
    const { role, roleLoading } = useRole();
    // "admin" | "clubManager" | "member"

    return (
        <div>
            <div className="drawer lg:drawer-open">
                <input id="my-drawer-4" type="checkbox" className="drawer-toggle" />
                <div className="drawer-content">
                    {/* Navbar */}
                    <nav className="navbar w-full bg-base-300">
                        <label htmlFor="my-drawer-4" aria-label="open sidebar" className="btn btn-square btn-ghost">
                            {/* Sidebar toggle icon */}
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" strokeLinejoin="round" strokeLinecap="round" strokeWidth="2" fill="none" stroke="currentColor" className="my-1.5 inline-block size-4">
                                <path d="M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z"></path>
                                <path d="M9 4v16"></path>
                                <path d="M14 10l2 2l-2 2"></path>
                            </svg>
                        </label>
                        <div className="px-4">
                            <Logo />
                        </div>
                    </nav>

                    {/* Page content */}
                    <Outlet />
                </div>

                <div className="drawer-side is-drawer-close:overflow-visible">
                    <label htmlFor="my-drawer-4" aria-label="close sidebar" className="drawer-overlay"></label>
                    <div className="flex min-h-full flex-col items-start bg-base-200 is-drawer-close:w-14 is-drawer-open:w-64">
                        <ul className="menu w-full grow">
                            {/* Home page */}
                            <li>
                                <Link to={"/"} className="is-drawer-close:tooltip is-drawer-close:tooltip-right" data-tip="Homepage">
                                    <FaHome className="inline-block mr-2" />
                                    <span className="is-drawer-close:hidden">Home Page</span>
                                </Link>
                            </li>

                            {/* Admin */}
                            {role === "admin" && (
                                <>
                                    <li>
                                        <Link to={"/dashboard/admin"} className="is-drawer-close:tooltip is-drawer-close:tooltip-right" data-tip="Admin Overview">
                                            <FaUserShield className="inline-block mr-2" />
                                            <span className="is-drawer-close:hidden">Admin Overview</span>
                                        </Link>
                                        <Link to={"/dashboard/admin/manage-users"} className="is-drawer-close:tooltip is-drawer-close:tooltip-right" data-tip="Manage Users">
                                            <FaUsers className="inline-block mr-2" />
                                            <span className="is-drawer-close:hidden">Manage Users</span>
                                        </Link>
                                        <Link to={"/dashboard/admin/manage-clubs"} className="is-drawer-close:tooltip is-drawer-close:tooltip-right" data-tip="Manage Clubs">
                                            <FaBuilding className="inline-block mr-2" />
                                            <span className="is-drawer-close:hidden">Manage Clubs</span>
                                        </Link>
                                        <Link to={"/dashboard/admin/transactions"} className="is-drawer-close:tooltip is-drawer-close:tooltip-right" data-tip="Transactions">
                                            <FaMoneyBillWave className="inline-block mr-2" />
                                            <span className="is-drawer-close:hidden">Transactions</span>
                                        </Link>
                                    </li>
                                </>
                            )}

                            {/* Manager */}
                            {role === "clubManager" && (
                                <>
                                    <li>
                                        <Link to={"/dashboard/manager"} className="is-drawer-close:tooltip is-drawer-close:tooltip-right" data-tip="Manager">
                                            <FaUserTie className="inline-block mr-2" />
                                            <span className="is-drawer-close:hidden">Manager Overview</span>
                                        </Link>
                                        <Link to={"/dashboard/manager/my-clubs"} className="is-drawer-close:tooltip is-drawer-close:tooltip-right" data-tip="My Clubs">
                                            <FaUsers className="inline-block mr-2" />
                                            <span className="is-drawer-close:hidden">My Clubs</span>
                                        </Link>
                                        <Link to={"/dashboard/manager/club-members"} className="is-drawer-close:tooltip is-drawer-close:tooltip-right" data-tip="Club Members">
                                            <FaUserFriends className="inline-block mr-2" />
                                            <span className="is-drawer-close:hidden">Club Members</span>
                                        </Link>
                                        <Link to={"/dashboard/manager/events-management"} className="is-drawer-close:tooltip is-drawer-close:tooltip-right" data-tip="Events Management">
                                            <FaCalendarAlt className="inline-block mr-2" />
                                            <span className="is-drawer-close:hidden">Events Management</span>
                                        </Link>
                                        <Link to={"/dashboard/manager/event-registrations"} className="is-drawer-close:tooltip is-drawer-close:tooltip-right" data-tip="Event Registrations">
                                            <FaClipboardList className="inline-block mr-2" />
                                            <span className="is-drawer-close:hidden">Event Registrations</span>
                                        </Link>
                                    </li>
                                </>
                            )}

                            {/* Member */}
                            {role === "member" && (
                                <>
                                    <li>
                                        <Link to={"/dashboard/member"} className="is-drawer-close:tooltip is-drawer-close:tooltip-right" data-tip="Member Overview">
                                            <FaUsers className="inline-block mr-2" />
                                            <span className="is-drawer-close:hidden">Member Overview</span>
                                        </Link>
                                        <Link to={"/dashboard/member/my-clubs"} className="is-drawer-close:tooltip is-drawer-close:tooltip-right" data-tip="My Clubs">
                                            <FaBuilding className="inline-block mr-2" />
                                            <span className="is-drawer-close:hidden">My Clubs</span>
                                        </Link>
                                        <Link to={"/dashboard/member/my-events"} className="is-drawer-close:tooltip is-drawer-close:tooltip-right" data-tip="My Events">
                                            <FaCalendarAlt className="inline-block mr-2" />
                                            <span className="is-drawer-close:hidden">My Events</span>
                                        </Link>
                                        <Link to={"/dashboard/member/payment-history"} className="is-drawer-close:tooltip is-drawer-close:tooltip-right" data-tip="Payment History">
                                            <FaMoneyCheckAlt className="inline-block mr-2" />
                                            <span className="is-drawer-close:hidden">Payment History</span>
                                        </Link>
                                    </li>
                                </>
                            )}

                            {/* Settings */}
                            <li>
                                <Link to={"/"} className="is-drawer-close:tooltip is-drawer-close:tooltip-right" data-tip="Settings">
                                    <FaCog className="inline-block mr-2" />
                                    <span className="is-drawer-close:hidden">Settings</span>
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashBoard;
