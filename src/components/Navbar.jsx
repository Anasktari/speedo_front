import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getCurrentUser, logout } from "../auth/auth";

export default function Navbar({ sidebarOpen, setSidebarOpen }) {
    const [currentTime, setCurrentTime] = useState("");
    const [user, setUser] = useState(null);
    const [notifications, setNotifications] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        // Update time
        const updateTime = () => {
            const now = new Date();
            setCurrentTime(
                now.toLocaleTimeString("fr-FR", {
                    hour: "2-digit",
                    minute: "2-digit",
                })
            );
        };

        updateTime();
        const timer = setInterval(updateTime, 60000);

        // Load user data
        const userData = getCurrentUser();
        setUser(userData);

        // Mock notifications
        setNotifications([
            { id: 1, message: "Nouvelle livraison assignée", time: "2 min", read: false },
            { id: 2, message: "Paiement reçu", time: "15 min", read: false },
            { id: 3, message: "Rapport disponible", time: "1h", read: true },
        ]);

        return () => clearInterval(timer);
    }, []);

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    const unreadCount = notifications.filter((n) => !n.read).length;

    return (
        <nav className="navbar">
            {/* Left Section */}
            <div className="nav-left">
                <button className="menu-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
                    <i className="fas fa-bars"></i>
                </button>

                <div className="logo-container" onClick={() => navigate("/home")} style={{ cursor: "pointer" }}>
                    <div className="logo">
                        {/* Remplacez l'icône par votre logo */}
                        <img src="/logo/Speedo_Livraison_logo_only.png" alt="Speedo Delivery" className="logo-img" />
                    </div>
                </div>
            </div>

            {/* Center Section */}
            <div className="nav-center">
                <div className="search-container">
                    <i className="fas fa-search"></i>
                    <input type="text" placeholder="Rechercher..." className="search-input" />
                </div>

                <div className="time-display">
                    <i className="fas fa-clock"></i>
                    <span>{currentTime}</span>
                </div>
            </div>

            {/* Right Section */}
            <div className="nav-right">
                {/* Notifications */}
                <div className="notification-wrapper">
                    <button className="notification-btn">
                        <i className="fas fa-bell"></i>
                        {unreadCount > 0 && <span className="notification-badge">{unreadCount}</span>}
                    </button>
                </div>

                {/* User Profile */}
                <div className="user-profile">
                    <div className="user-avatar">{user?.name?.charAt(0) || user?.role?.charAt(0) || "U"}</div>
                    <div className="user-info">
                        <div className="user-name">{user?.name || user?.role}</div>
                        <div className="user-role">
                            {user?.role === "admin" && "Administrateur"}
                            {user?.role === "shipper" && "Expéditeur"}
                            {user?.role === "driver" && "Livreur"}
                        </div>
                    </div>

                    <div className="user-dropdown">
                        <div className="dropdown-header">
                            <div className="dropdown-avatar">{user?.name?.charAt(0) || user?.role?.charAt(0) || "U"}</div>
                            <div>
                                <h4>{user?.name || user?.role}</h4>
                                <p>{user?.email}</p>
                            </div>
                        </div>
                        <div className="dropdown-menu">
                            <button className="dropdown-item" onClick={() => navigate("/profile")}>
                                <i className="fas fa-user"></i>
                                Mon Profil
                            </button>
                            <button className="dropdown-item" onClick={() => navigate("/settings")}>
                                <i className="fas fa-cog"></i>
                                Paramètres
                            </button>
                            <div className="dropdown-divider"></div>
                            <button className="dropdown-item" onClick={handleLogout}>
                                <i className="fas fa-sign-out-alt"></i>
                                Déconnexion
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
}
