import { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function Earnings() {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const earnings = [
        { date: "2024-01-15", deliveries: 8, amount: "240 DT", status: "Payé" },
        { date: "2024-01-14", deliveries: 7, amount: "210 DT", status: "Payé" },
        { date: "2024-01-13", deliveries: 9, amount: "270 DT", status: "En attente" },
        { date: "2024-01-12", deliveries: 6, amount: "180 DT", status: "Payé" },
    ];

    return (
        <div className="app-container">
            <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

            <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

            <main className="main-content">
                <div className="page-header">
                    <h1>💰 Mes Gains</h1>
                    <p>Suivez vos revenus et paiements</p>
                </div>

                <div className="stats-grid">
                    <div className="stat-card">
                        <div className="stat-icon" style={{ background: "#2ecc7120", color: "#2ecc71" }}>
                            <i className="fas fa-money-bill-wave"></i>
                        </div>
                        <div className="stat-info">
                            <h3>900 DT</h3>
                            <p>Gains ce mois</p>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon" style={{ background: "#3498db20", color: "#3498db" }}>
                            <i className="fas fa-shipping-fast"></i>
                        </div>
                        <div className="stat-info">
                            <h3>30</h3>
                            <p>Livraisons</p>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon" style={{ background: "#9b59b620", color: "#9b59b6" }}>
                            <i className="fas fa-wallet"></i>
                        </div>
                        <div className="stat-info">
                            <h3>30 DT</h3>
                            <p>Moyenne par livraison</p>
                        </div>
                    </div>
                </div>

                <div className="content-card">
                    <h3>📊 Détails des Gains</h3>
                    <div className="table-container">
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>Date</th>
                                    <th>Livraisons</th>
                                    <th>Montant</th>
                                    <th>Statut</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {earnings.map((earning, index) => (
                                    <tr key={index}>
                                        <td>{earning.date}</td>
                                        <td>{earning.deliveries}</td>
                                        <td>{earning.amount}</td>
                                        <td>
                                            <span className={`status-badge ${earning.status.toLowerCase()}`}>{earning.status}</span>
                                        </td>
                                        <td>
                                            <button className="action-btn">
                                                <i className="fas fa-download"></i>
                                                Reçu
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="content-card">
                    <h3>💳 Paiements</h3>
                    <div className="payment-methods">
                        <div className="method-card active">
                            <i className="fas fa-university"></i>
                            <h4>Virement Bancaire</h4>
                            <p>IBAN: TN59 1000 1234 5678 9012 3456</p>
                        </div>
                        <div className="method-card">
                            <i className="fas fa-money-bill-wave"></i>
                            <h4>Espèces</h4>
                            <p>Paiement en main propre</p>
                        </div>
                        <button className="add-method">
                            <i className="fas fa-plus"></i>
                            Ajouter une méthode
                        </button>
                    </div>
                </div>
            </main>
        </div>
    );
}
