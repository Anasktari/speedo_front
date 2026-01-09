import { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function Users() {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const users = [
        { id: 1, name: "Mohamed Ali", email: "mohamed@example.com", role: "Admin", status: "Actif" },
        { id: 2, name: "Sarah Ben", email: "sarah@example.com", role: "Shipper", status: "Actif" },
        { id: 3, name: "Karim J.", email: "karim@example.com", role: "Driver", status: "Inactif" },
        { id: 4, name: "Ali R.", email: "ali@example.com", role: "Shipper", status: "Actif" },
    ];

    return (
        <div className="app-container">
            <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

            <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

            <main className="main-content">
                <div className="page-header">
                    <h1>👥 Gestion des Utilisateurs</h1>
                    <p>Administrez les utilisateurs de la plateforme</p>
                    <button className="btn-primary">
                        <i className="fas fa-user-plus"></i>
                        Ajouter un utilisateur
                    </button>
                </div>

                <div className="content-card">
                    <div className="table-container">
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Nom</th>
                                    <th>Email</th>
                                    <th>Rôle</th>
                                    <th>Statut</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map((user) => (
                                    <tr key={user.id}>
                                        <td>{user.id}</td>
                                        <td>{user.name}</td>
                                        <td>{user.email}</td>
                                        <td>
                                            <span className={`role-badge ${user.role.toLowerCase()}`}>{user.role}</span>
                                        </td>
                                        <td>
                                            <span className={`status-badge ${user.status.toLowerCase()}`}>{user.status}</span>
                                        </td>
                                        <td>
                                            <button className="action-btn edit">
                                                <i className="fas fa-edit"></i>
                                            </button>
                                            <button className="action-btn delete">
                                                <i className="fas fa-trash"></i>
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
