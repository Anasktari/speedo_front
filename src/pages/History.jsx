import { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function History() {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const history = [
        { id: "#12345", date: "2024-01-15", status: "Livré", amount: "45 DT" },
        { id: "#12346", date: "2024-01-14", status: "Livré", amount: "32 DT" },
        { id: "#12347", date: "2024-01-13", status: "Annulé", amount: "58 DT" },
        { id: "#12348", date: "2024-01-12", status: "Livré", amount: "27 DT" },
    ];

    return (
        <div className="app-container">
            <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

            <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

            <main className="main-content">
                <div className="page-header">
                    <h1>📜 Historique</h1>
                    <p>Vos livraisons précédentes</p>
                </div>

                <div className="content-card">
                    <div className="history-filters">
                        <select className="filter-select">
                            <option>Toutes les livraisons</option>
                            <option>Livrées</option>
                            <option>Annulées</option>
                            <option>Ce mois</option>
                        </select>

                        <div className="date-range">
                            <input type="date" />
                            <span>à</span>
                            <input type="date" />
                        </div>
                    </div>

                    <div className="table-container">
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>ID Commande</th>
                                    <th>Date</th>
                                    <th>Statut</th>
                                    <th>Montant</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {history.map((item, index) => (
                                    <tr key={index}>
                                        <td>{item.id}</td>
                                        <td>{item.date}</td>
                                        <td>
                                            <span className={`status-badge ${item.status.toLowerCase()}`}>{item.status}</span>
                                        </td>
                                        <td>{item.amount}</td>
                                        <td>
                                            <button className="action-btn">
                                                <i className="fas fa-redo"></i>
                                                Recommander
                                            </button>
                                            <button className="action-btn">
                                                <i className="fas fa-download"></i>
                                                Facture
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
