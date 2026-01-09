import { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function DriverMap() {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const deliveries = [
        { id: 1, address: "Rue Habib Bourguiba, Tunis", status: "En cours", priority: "Haute" },
        { id: 2, address: "Avenue de la Liberté, Lac 2", status: "À venir", priority: "Moyenne" },
        { id: 3, address: "Rue du Japon, Berges du Lac", status: "Terminé", priority: "Basse" },
    ];

    return (
        <div className="app-container">
            <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

            <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

            <main className="main-content">
                <div className="page-header">
                    <h1>🗺️ Carte des Livraisons</h1>
                    <p>Planifiez et suivez vos tournées</p>
                    <div className="header-actions">
                        <button className="btn-primary">
                            <i className="fas fa-play-circle"></i>
                            Démarrer la tournée
                        </button>
                        <button className="btn-secondary">
                            <i className="fas fa-download"></i>
                            Télécharger l'itinéraire
                        </button>
                    </div>
                </div>

                <div className="content-grid">
                    <div className="content-card map-card">
                        <div className="map-placeholder">
                            <i className="fas fa-map-marked-alt"></i>
                            <h3>Carte Interactive</h3>
                            <p>Visualisation de vos points de livraison</p>
                            <div className="map-legend">
                                <div className="legend-item">
                                    <span className="legend-dot active"></span>
                                    En cours
                                </div>
                                <div className="legend-item">
                                    <span className="legend-dot upcoming"></span>À venir
                                </div>
                                <div className="legend-item">
                                    <span className="legend-dot completed"></span>
                                    Terminé
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="content-card">
                        <h3>📍 Points de Livraison</h3>
                        <div className="deliveries-list">
                            {deliveries.map((delivery) => (
                                <div key={delivery.id} className="delivery-point">
                                    <div className="point-number">{delivery.id}</div>
                                    <div className="point-info">
                                        <h4>{delivery.address}</h4>
                                        <div className="point-meta">
                                            <span className={`priority-badge ${delivery.priority.toLowerCase()}`}>{delivery.priority}</span>
                                            <span className={`status-badge ${delivery.status.toLowerCase()}`}>{delivery.status}</span>
                                        </div>
                                    </div>
                                    <button className="point-action">
                                        <i className="fas fa-directions"></i>
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
