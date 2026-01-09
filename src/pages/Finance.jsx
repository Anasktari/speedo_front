import { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function Finance() {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const transactions = [
        { id: "#TXN001", date: "2024-01-15", description: "Livraison #12345", amount: "45 DT", type: "Revenu" },
        { id: "#TXN002", date: "2024-01-14", description: "Frais de service", amount: "-5 DT", type: "Dépense" },
        { id: "#TXN003", date: "2024-01-13", description: "Livraison #12346", amount: "32 DT", type: "Revenu" },
        { id: "#TXN004", date: "2024-01-12", description: "Paiement driver", amount: "-15 DT", type: "Dépense" },
    ];

    return (
        <div className="app-container">
            <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

            <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

            <main className="main-content">
                <div className="page-header">
                    <h1>💰 Gestion Financière</h1>
                    <p>Revenus, dépenses et transactions</p>
                </div>

                <div className="stats-grid">
                    <div className="stat-card">
                        <div className="stat-icon" style={{ background: "#2ecc7120", color: "#2ecc71" }}>
                            <i className="fas fa-arrow-up"></i>
                        </div>
                        <div className="stat-info">
                            <h3>12,450 DT</h3>
                            <p>Revenus totaux</p>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon" style={{ background: "#e74c3c20", color: "#e74c3c" }}>
                            <i className="fas fa-arrow-down"></i>
                        </div>
                        <div className="stat-info">
                            <h3>3,210 DT</h3>
                            <p>Dépenses totales</p>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon" style={{ background: "#3498db20", color: "#3498db" }}>
                            <i className="fas fa-wallet"></i>
                        </div>
                        <div className="stat-info">
                            <h3>9,240 DT</h3>
                            <p>Bénéfice net</p>
                        </div>
                    </div>
                </div>

                <div className="content-card">
                    <h3>📊 Transactions Récentes</h3>
                    <div className="table-container">
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Date</th>
                                    <th>Description</th>
                                    <th>Montant</th>
                                    <th>Type</th>
                                </tr>
                            </thead>
                            <tbody>
                                {transactions.map((txn, index) => (
                                    <tr key={index}>
                                        <td>{txn.id}</td>
                                        <td>{txn.date}</td>
                                        <td>{txn.description}</td>
                                        <td className={txn.amount.startsWith("-") ? "negative" : "positive"}>{txn.amount}</td>
                                        <td>
                                            <span className={`type-badge ${txn.type.toLowerCase()}`}>{txn.type}</span>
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
