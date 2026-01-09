import { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function Scanner() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [scannedCode, setScannedCode] = useState("");

    const handleScan = () => {
        // Simuler un scan
        const mockCode = "DLV" + Math.floor(100000 + Math.random() * 900000);
        setScannedCode(mockCode);
    };

    const handleDelivery = () => {
        if (scannedCode) {
            alert(`Livraison ${scannedCode} confirmée avec succès!`);
            setScannedCode("");
        }
    };

    return (
        <div className="app-container">
            <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

            <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

            <main className="main-content">
                <div className="page-header">
                    <h1>📷 Scanner QR Code</h1>
                    <p>Scannez les codes QR pour confirmer les livraisons</p>
                </div>

                <div className="content-grid">
                    <div className="content-card scanner-card">
                        <div className="scanner-placeholder">
                            <i className="fas fa-qrcode"></i>
                            <h3>Zone de Scan</h3>
                            <p>Positionnez le code QR dans le cadre</p>
                            <button onClick={handleScan} className="btn-primary scan-btn">
                                <i className="fas fa-camera"></i>
                                Simuler un scan
                            </button>
                        </div>
                    </div>

                    <div className="content-card">
                        <h3>📦 Informations de Livraison</h3>

                        {scannedCode ? (
                            <div className="delivery-info">
                                <div className="info-card">
                                    <div className="info-header">
                                        <h4>Colis #{scannedCode}</h4>
                                        <span className="status-badge pending">En attente</span>
                                    </div>

                                    <div className="info-details">
                                        <div className="detail-item">
                                            <span className="detail-label">Client</span>
                                            <span className="detail-value">Mohamed Ali</span>
                                        </div>
                                        <div className="detail-item">
                                            <span className="detail-label">Adresse</span>
                                            <span className="detail-value">Rue Habib Bourguiba, Tunis</span>
                                        </div>
                                        <div className="detail-item">
                                            <span className="detail-label">Contact</span>
                                            <span className="detail-value">+216 12 345 678</span>
                                        </div>
                                        <div className="detail-item">
                                            <span className="detail-label">Montant</span>
                                            <span className="detail-value">45 DT</span>
                                        </div>
                                    </div>

                                    <div className="delivery-actions">
                                        <button onClick={handleDelivery} className="btn-success">
                                            <i className="fas fa-check"></i>
                                            Confirmer la livraison
                                        </button>
                                        <button onClick={() => setScannedCode("")} className="btn-secondary">
                                            <i className="fas fa-times"></i>
                                            Annuler
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="empty-state">
                                <i className="fas fa-qrcode"></i>
                                <p>Aucun code scanné</p>
                                <small>Scannez un code QR pour voir les informations</small>
                            </div>
                        )}

                        <div className="recent-scans">
                            <h4>Scans récents</h4>
                            <div className="scans-list">
                                <div className="scan-item">
                                    <span className="scan-code">#DLV789012</span>
                                    <span className="scan-time">14:30</span>
                                    <span className="scan-status success">Livré</span>
                                </div>
                                <div className="scan-item">
                                    <span className="scan-code">#DLV789011</span>
                                    <span className="scan-time">13:45</span>
                                    <span className="scan-status success">Livré</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
