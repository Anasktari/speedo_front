import { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function Payment() {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const payments = [
        { id: "#PAY001", date: "2024-01-15", amount: "45 DT", method: "Carte", status: "Payé" },
        { id: "#PAY002", date: "2024-01-14", amount: "32 DT", method: "Espèces", status: "En attente" },
        { id: "#PAY003", date: "2024-01-13", amount: "58 DT", method: "Carte", status: "Payé" },
    ];

    return (
        <div className="app-container">
            <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

            <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

            <main className="main-content">
                <div className="page-header">
                    <h1>💳 Paiement</h1>
                    <p>Gérez vos paiements et factures</p>
                    <button className="btn-primary">
                        <i className="fas fa-plus"></i>
                        Nouveau paiement
                    </button>
                </div>

                <div className="stats-grid">
                    <div className="stat-card">
                        <div className="stat-icon" style={{ background: "#2ecc7120", color: "#2ecc71" }}>
                            <i className="fas fa-check-circle"></i>
                        </div>
                        <div className="stat-info">
                            <h3>850 DT</h3>
                            <p>Payés ce mois</p>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon" style={{ background: "#f39c1220", color: "#f39c12" }}>
                            <i className="fas fa-clock"></i>
                        </div>
                        <div className="stat-info">
                            <h3>120 DT</h3>
                            <p>En attente</p>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon" style={{ background: "#3498db20", color: "#3498db" }}>
                            <i className="fas fa-credit-card"></i>
                        </div>
                        <div className="stat-info">
                            <h3>12</h3>
                            <p>Transactions</p>
                        </div>
                    </div>
                </div>

                <div className="content-card">
                    <h3>📋 Historique des Paiements</h3>
                    <div className="table-container">
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Date</th>
                                    <th>Montant</th>
                                    <th>Méthode</th>
                                    <th>Statut</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {payments.map((payment, index) => (
                                    <tr key={index}>
                                        <td>{payment.id}</td>
                                        <td>{payment.date}</td>
                                        <td>{payment.amount}</td>
                                        <td>{payment.method}</td>
                                        <td>
                                            <span className={`status-badge ${payment.status.toLowerCase()}`}>{payment.status}</span>
                                        </td>
                                        <td>
                                            <button className="action-btn">
                                                <i className="fas fa-download"></i>
                                            </button>
                                            <button className="action-btn">
                                                <i className="fas fa-print"></i>
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>
        </div>
    );
}
