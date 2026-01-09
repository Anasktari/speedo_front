import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { getRole, logout, getCurrentUser } from "../auth/auth";

export default function Sidebar({ isOpen = false, onClose }) {
    const location = useLocation();
    const navigate = useNavigate();
    const [user, setUser] = useState(null);

    const role = getRole();

    useEffect(() => {
        const loadUserData = () => {
            const userData = getCurrentUser();
            setUser(userData);
        };
        loadUserData();
    }, []);

    // Define menu items based on role
    const getMenuItems = () => {
        const commonItems = [
            {
                id: "dashboard",
                icon: "fas fa-tachometer-alt",
                label: "Dashboard",
                path: `/${role}`,
                exact: true,
            },
            {
                id: "profile",
                icon: "fas fa-user",
                label: "Mon Profil",
                path: "/profile",
            },
            {
                id: "settings",
                icon: "fas fa-cog",
                label: "Paramètres",
                path: "/settings",
            },
        ];

        const adminItems = [
            {
                id: "deliveries",
                icon: "fas fa-shipping-fast",
                label: "Livraisons",
                path: "/admin/deliveries",
            },
            {
                id: "users",
                icon: "fas fa-users",
                label: "Utilisateurs",
                path: "/admin/users",
            },
            {
                id: "finance",
                icon: "fas fa-chart-line",
                label: "Finance",
                path: "/admin/finance",
            },
            {
                id: "reports",
                icon: "fas fa-chart-bar",
                label: "Rapports",
                path: "/admin/reports",
            },
        ];

        const shipperItems = [
            {
                id: "deliveries",
                icon: "fas fa-box",
                label: "Mes Colis",
                path: "/shipper/deliveries",
            },
            {
                id: "new-delivery",
                icon: "fas fa-plus-circle",
                label: "Nouvelle Livraison",
                path: "/shipper/new-delivery",
            },
            {
                id: "payment",
                icon: "fas fa-credit-card",
                label: "Paiement",
                path: "/payment",
            },
            {
                id: "tracking",
                icon: "fas fa-map-marker-alt",
                label: "Suivi",
                path: "/tracking",
            },
            {
                id: "history",
                icon: "fas fa-history",
                label: "Historique",
                path: "/shipper/history",
            },
        ];

        const driverItems = [
            {
                id: "deliveries",
                icon: "fas fa-route",
                label: "Mes Tournées",
                path: "/driver/deliveries",
            },
            {
                id: "map",
                icon: "fas fa-map",
                label: "Carte Live",
                path: "/driver/map",
            },
            {
                id: "scanner",
                icon: "fas fa-qrcode",
                label: "Scanner",
                path: "/driver/scanner",
            },
            {
                id: "earnings",
                icon: "fas fa-money-bill-wave",
                label: "Mes Gains",
                path: "/driver/earnings",
            },
            {
                id: "schedule",
                icon: "fas fa-calendar-alt",
                label: "Planning",
                path: "/driver/schedule",
            },
        ];

        let roleItems = [];
        switch (role) {
            case "admin":
                roleItems = adminItems;
                break;
            case "shipper":
                roleItems = shipperItems;
                break;
            case "driver":
                roleItems = driverItems;
                break;
            default:
                roleItems = [];
        }

        return [...commonItems, ...roleItems];
    };

    const menuItems = getMenuItems();

    const isActive = (path) => {
        return location.pathname === path || location.pathname.startsWith(path);
    };

    const handleLogout = () => {
        logout();
        navigate("/login");
        onClose?.();
    };

    return (
        <>
            {/* Mobile Overlay */}
            {isOpen && <div className="sidebar-overlay" onClick={onClose} />}

            {/* Sidebar */}
            <aside className={`sidebar ${isOpen ? "open" : ""}`}>
                {/* Header */}
                <div className="sidebar-header">
                    <div className="sidebar-logo">
                        <div className="logo-circle">
                            <i className="fas fa-shipping-fast"></i>
                        </div>
                        <div className="logo-text">
                            <h3>Speedo Delivery</h3>
                            <span className="logo-subtitle">Dashboard</span>
                        </div>
                    </div>
                    <button className="sidebar-close" onClick={onClose}>
                        <i className="fas fa-times"></i>
                    </button>
                </div>

                {/* User Profile */}
                <div className="sidebar-user">
                    <div className="user-avatar">
                        <div className="avatar-circle">{user?.name?.charAt(0) || user?.role?.charAt(0) || "U"}</div>
                    </div>
                    <div className="user-info">
                        <h4>{user?.name || role}</h4>
                        <p className="user-email">{user?.email || `${role}@speedo.tn`}</p>
                        <span className="user-role-badge">
                            {role === "admin" && "👑 Admin"}
                            {role === "shipper" && "📦 Shipper"}
                            {role === "driver" && "🚚 Driver"}
                        </span>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="sidebar-nav">
                    <ul className="nav-list">
                        {menuItems.map((item) => (
                            <li key={item.id} className="nav-item">
                                <Link to={item.path} className={`nav-link ${isActive(item.path) ? "active" : ""}`} onClick={onClose}>
                                    <i className={item.icon}></i>
                                    <span>{item.label}</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* Footer */}
                <div className="sidebar-footer">
                    <button className="footer-btn logout-btn" onClick={handleLogout}>
                        <i className="fas fa-sign-out-alt"></i>
                        <span>Déconnexion</span>
                    </button>
                    <div className="footer-info">
                        <p className="copyright">© 2024 Speedo Delivery</p>
                    </div>
                </div>
            </aside>
        </>
    );
}
