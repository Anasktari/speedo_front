import { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { useNavigate } from "react-router-dom";

export default function DashboardShipper() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const navigate = useNavigate();

    const stats = [
        { icon: "fas fa-box", value: "45", label: "Colis actifs", color: "#3498db" },
        { icon: "fas fa-check-circle", value: "12", label: "Livrés aujourd'hui", color: "#2ecc71" },
        { icon: "fas fa-clock", value: "3", label: "En attente", color: "#f39c12" },
        { icon: "fas fa-exclamation-triangle", value: "1", label: "Problèmes", color: "#e74c3c" },
    ];

    const packages = [
        { id: "#12345", status: "En cours", destination: "Tunis Centre", time: "30 min" },
        { id: "#12346", status: "Livré", destination: "Lac 2", time: "2h" },
        { id: "#12347", status: "En attente", destination: "Manouba", time: "Demain" },
    ];

    return (
        <div className="app-container">
            <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

            <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

            <main className="main-content">
                <div className="dashboard-header">
                    <h1>👋 Bienvenue, Expéditeur</h1>
                    <p>Suivez et gérez vos colis</p>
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
                        </div>
                    ))}
                </div>

                <div className="content-grid">
                    <div className="content-card">
                        <h3>📦 Mes Colis Récents</h3>
                        <div className="packages-list">
                            {packages.map((pkg, index) => (
                                <div key={index} className="package-item">
                                    <div className="package-id">{pkg.id}</div>
                                    <div className="package-status">
                                        <span className={`status-badge ${pkg.status.toLowerCase().replace(" ", "-")}`}>{pkg.status}</span>
                                    </div>
                                    <div className="package-destination">{pkg.destination}</div>
                                    <div className="package-time">{pkg.time}</div>
                                </div>
                            ))}
                        </div>
                        <button onClick={() => navigate("/shipper/deliveries")} className="view-all-btn">
                            Voir tous les colis
                        </button>
                    </div>

                    <div className="content-card">
                        <h3>🚀 Actions Rapides</h3>
                        <div className="quick-actions">
                            <button onClick={() => navigate("/shipper/new-delivery")} className="quick-btn primary">
                                <i className="fas fa-plus"></i>
                                Nouveau colis
                            </button>
                            <button onClick={() => navigate("/tracking")} className="quick-btn">
                                <i className="fas fa-search-location"></i>
                                Suivre un colis
                            </button>
                            <button onClick={() => navigate("/payment")} className="quick-btn">
                                <i className="fas fa-credit-card"></i>
                                Paiement
                            </button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
