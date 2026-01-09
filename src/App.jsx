import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import DashboardAdmin from "./pages/DashboardAdmin";
import DashboardShipper from "./pages/DashboardShipper";
import DashboardDriver from "./pages/DashboardDriver";
import ProtectedRoute from "./auth/ProtectedRoute";

// Import ALL pages
import Deliveries from "./pages/Deliveries";
import Users from "./pages/Users";
import Finance from "./pages/Finance";
import Reports from "./pages/Reports";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import Home from "./pages/Home";
import Payment from "./pages/Payment";
import Tracking from "./pages/Tracking";
import History from "./pages/History";
import DriverMap from "./pages/DriverMap";
import Scanner from "./pages/Scanner";
import Earnings from "./pages/Earnings";
import Schedule from "./pages/Schedule";

import "./index.css";

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                {/* Public Routes */}

                <Route path="/" element={<Navigate to="/home" replace />} />
                <Route path="/home" element={<Home />} />
                <Route path="/login" element={<Login />} />

                {/* Admin Routes */}
                <Route
                    path="/admin"
                    element={
                        <ProtectedRoute role="admin">
                            <DashboardAdmin />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin/deliveries"
                    element={
                        <ProtectedRoute role="admin">
                            <Deliveries role="admin" />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin/users"
                    element={
                        <ProtectedRoute role="admin">
                            <Users />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin/finance"
                    element={
                        <ProtectedRoute role="admin">
                            <Finance />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin/reports"
                    element={
                        <ProtectedRoute role="admin">
                            <Reports />
                        </ProtectedRoute>
                    }
                />

                {/* Shipper Routes */}
                <Route
                    path="/shipper"
                    element={
                        <ProtectedRoute role="shipper">
                            <DashboardShipper />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/shipper/deliveries"
                    element={
                        <ProtectedRoute role="shipper">
                            <Deliveries role="shipper" />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/shipper/new-delivery"
                    element={
                        <ProtectedRoute role="shipper">
                            <Deliveries role="shipper" mode="new" />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/payment"
                    element={
                        <ProtectedRoute role="shipper">
                            <Payment />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/tracking"
                    element={
                        <ProtectedRoute role="shipper">
                            <Tracking />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/shipper/history"
                    element={
                        <ProtectedRoute role="shipper">
                            <History />
                        </ProtectedRoute>
                    }
                />

                {/* Driver Routes */}
                <Route
                    path="/driver"
                    element={
                        <ProtectedRoute role="driver">
                            <DashboardDriver />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/driver/deliveries"
                    element={
                        <ProtectedRoute role="driver">
                            <Deliveries role="driver" />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/driver/map"
                    element={
                        <ProtectedRoute role="driver">
                            <DriverMap />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/driver/scanner"
                    element={
                        <ProtectedRoute role="driver">
                            <Scanner />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/driver/earnings"
                    element={
                        <ProtectedRoute role="driver">
                            <Earnings />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/driver/schedule"
                    element={
                        <ProtectedRoute role="driver">
                            <Schedule />
                        </ProtectedRoute>
                    }
                />

                {/* Common Routes (accessible to all authenticated users) */}
                <Route
                    path="/profile"
                    element={
                        <ProtectedRoute>
                            <Profile />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/settings"
                    element={
                        <ProtectedRoute>
                            <Settings />
                        </ProtectedRoute>
                    }
                />

                {/* Catch all - Redirect to login */}
                <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
        </BrowserRouter>
    );
}
