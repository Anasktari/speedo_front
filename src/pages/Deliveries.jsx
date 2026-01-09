import { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function Deliveries({ role = "admin", mode = "list" }) {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const deliveries = [
        { id: "#12345", client: "Mohamed Ali", status: "En cours", date: "2024-01-15", amount: "45 DT" },
        { id: "#12346", client: "Sarah Ben", status: "Livré", date: "2024-01-14", amount: "32 DT" },
        { id: "#12347", client: "Karim J.", status: "En attente", date: "2024-01-16", amount: "58 DT" },
        { id: "#12348", client: "Ali R.", status: "Annulé", date: "2024-01-13", amount: "27 DT" },
    ];

    return (
        <div className="app-container">
            <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

            <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

            <main className="main-content">
                <div className="page-header">
                    <h1>📦 Gestion des Livraisons</h1>
                    <p>{role === "admin" ? "Toutes les livraisons" : "Mes livraisons"}</p>
                </div>

                <div className="content-card">
                    <div className="table-container">
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Client</th>
                                    <th>Statut</th>
                                    <th>Date</th>
                                    <th>Montant</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {deliveries.map((delivery, index) => (
                                    <tr key={index}>
                                        <td>{delivery.id}</td>
                                        <td>{delivery.client}</td>
                                        <td>
                                            <span className={`status-badge ${delivery.status.toLowerCase()}`}>{delivery.status}</span>
                                        </td>
                                        <td>{delivery.date}</td>
                                        <td>{delivery.amount}</td>
                                        <td>
                                            <button className="action-btn view">
                                                <i className="fas fa-eye"></i>
                                            </button>
                                            <button className="action-btn edit">
                                                <i className="fas fa-edit"></i>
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
