import { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function Reports() {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const reports = [
        { title: "Rapport Journalier", date: "15 Jan 2024", type: "PDF", size: "2.4 MB" },
        { title: "Rapport Mensuel", date: "Dec 2023", type: "Excel", size: "5.1 MB" },
        { title: "Analyse Clients", date: "10 Jan 2024", type: "PDF", size: "3.2 MB" },
        { title: "Performance Drivers", date: "5 Jan 2024", type: "Excel", size: "4.7 MB" },
    ];

    return (
        <div className="app-container">
            <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

            <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

            <main className="main-content">
                <div className="page-header">
                    <h1>📊 Rapports et Statistiques</h1>
                    <p>Analyses et données de performance</p>
                    <button className="btn-primary">
                        <i className="fas fa-plus"></i>
                        Générer un rapport
                    </button>
                </div>

                <div className="content-grid">
                    <div className="content-card">
                        <h3>📈 Rapports Disponibles</h3>
                        <div className="reports-list">
                            {reports.map((report, index) => (
                                <div key={index} className="report-item">
                                    <div className="report-icon">
                                        <i className={`fas fa-file-${report.type.toLowerCase()}`}></i>
                                    </div>
                                    <div className="report-info">
                                        <h4>{report.title}</h4>
                                        <p>
                                            Créé le {report.date} • {report.size}
                                        </p>
                                    </div>
                                    <div className="report-actions">
                                        <button className="action-btn">
                                            <i className="fas fa-download"></i>
                                        </button>
                                        <button className="action-btn">
                                            <i className="fas fa-eye"></i>
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="content-card">
                        <h3>📊 Statistiques Clés</h3>
                        <div className="stats-list">
                            <div className="stat-item">
                                <div className="stat-label">Livraisons réussies</div>
                                <div className="stat-value">98%</div>
                            </div>
                            <div className="stat-item">
                                <div className="stat-label">Temps moyen de livraison</div>
                                <div className="stat-value">2h 15min</div>
                            </div>
                            <div className="stat-item">
                                <div className="stat-label">Clients actifs</div>
                                <div className="stat-value">1,245</div>
                            </div>
                            <div className="stat-item">
                                <div className="stat-label">Satisfaction client</div>
                                <div className="stat-value">4.8/5</div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
