import { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { useNavigate } from "react-router-dom";

export default function DashboardDriver() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const navigate = useNavigate();

    const stats = [
        { icon: "fas fa-route", value: "8", label: "Tournées", color: "#3498db" },
        { icon: "fas fa-box", value: "24", label: "Colis livrés", color: "#2ecc71" },
        { icon: "fas fa-money-bill-wave", value: "450 DT", label: "Gains", color: "#9b59b6" },
        { icon: "fas fa-star", value: "4.8", label: "Note", color: "#f1c40f" },
    ];

    const deliveries = [
        { address: "Rue Habib Bourguiba, Tunis", status: "En cours", time: "10 min" },
        { address: "Avenue de la Liberté, Lac 2", status: "À venir", time: "45 min" },
        { address: "Rue du Japon, Berges du Lac", status: "Terminé", time: "2h" },
    ];

    return (
        <div className="app-container">
            <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

            <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

            <main className="main-content">
                <div className="dashboard-header">
                    <h1>👋 Bienvenue, Livreur</h1>
                    <p>Vos tournées du jour</p>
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
                        <h3>📍 Livraisons du Jour</h3>
                        <div className="deliveries-list">
                            {deliveries.map((delivery, index) => (
                                <div key={index} className="delivery-item">
                                    <div className="delivery-address">{delivery.address}</div>
                                    <div className="delivery-status">
                                        <span className={`status-badge ${delivery.status.toLowerCase()}`}>{delivery.status}</span>
                                    </div>
                                    <div className="delivery-time">{delivery.time}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="content-card">
                        <h3>🚀 Actions</h3>
                        <div className="quick-actions">
                            <button onClick={() => navigate("/driver/map")} className="quick-btn primary">
                                <i className="fas fa-play-circle"></i>
                                Démarrer tournée
                            </button>
                            <button onClick={() => navigate("/driver/scanner")} className="quick-btn">
                                <i className="fas fa-qrcode"></i>
                                Scanner QR
                            </button>
                            <button onClick={() => navigate("/driver/earnings")} className="quick-btn">
                                <i className="fas fa-money-bill-wave"></i>
                                Mes gains
                            </button>
                            <button onClick={() => navigate("/driver/schedule")} className="quick-btn">
                                <i className="fas fa-calendar-alt"></i>
                                Planning
                            </button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
