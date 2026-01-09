import { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { useNavigate } from "react-router-dom";

export default function DashboardAdmin() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const navigate = useNavigate();

    const stats = [
        { icon: "fas fa-shipping-fast", value: "1,245", label: "Livraisons", color: "#3498db", trend: "+12%" },
        { icon: "fas fa-clock", value: "89", label: "En cours", color: "#2ecc71", trend: "+8%" },
        { icon: "fas fa-money-bill-wave", value: "52,300 DT", label: "Revenus", color: "#9b59b6", trend: "+23%" },
        { icon: "fas fa-star", value: "98%", label: "Satisfaction", color: "#f1c40f", trend: "-2%" },
    ];

    const recentActivities = [
        { user: "Mohamed Ali", action: "Nouvelle livraison", time: "2 min" },
        { user: "Sarah Ben", action: "Paiement confirmé", time: "15 min" },
        { user: "Karim J.", action: "Profil mis à jour", time: "30 min" },
    ];

    return (
        <div className="app-container">
            <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

            <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

            <main className="main-content">
                <div className="dashboard-header">
                    <h1>👋 Bienvenue, Administrateur</h1>
                    <p>Gérez votre plateforme de livraison</p>
                </div>

                <div className="stats-grid">
                    {stats.map((stat, index) => (
                        <div key={index} className="stat-card">
                            <div className="stat-icon" style={{ background: `${stat.color}20`, color: stat.color }}>
                                <i className={stat.icon}></i>
                            </div>
                            <div className="stat-info">
                                <h3>{stat.value}</h3>
                                <p>{stat.label}</p>
                            </div>
                            <div className={`stat-trend ${stat.trend.startsWith("+") ? "positive" : "negative"}`}>{stat.trend}</div>
                        </div>
                    ))}
                </div>

                <div className="content-grid">
                    <div className="content-card">
                        <h3>📈 Activités Récentes</h3>
                        <div className="activities-list">
                            {recentActivities.map((activity, index) => (
                                <div key={index} className="activity-item">
                                    <div className="activity-avatar">{activity.user.charAt(0)}</div>
                                    <div className="activity-content">
                                        <h4>{activity.user}</h4>
                                        <p>{activity.action}</p>
                                    </div>
                                    <div className="activity-time">{activity.time}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="content-card">
                        <h3>⚡ Actions Rapides</h3>
                        <div className="quick-actions">
                            <button onClick={() => navigate("/admin/users")} className="quick-btn">
                                <i className="fas fa-users"></i>
                                Gérer les utilisateurs
                            </button>
                            <button onClick={() => navigate("/admin/reports")} className="quick-btn">
                                <i className="fas fa-chart-bar"></i>
                                Voir les rapports
                            </button>
                            <button onClick={() => navigate("/admin/finance")} className="quick-btn">
                                <i className="fas fa-chart-line"></i>
                                Finance
                            </button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
