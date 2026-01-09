import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function Tracking() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [trackingId, setTrackingId] = useState("");
    const [packageStatus, setPackageStatus] = useState(null);

    const statusSteps = [
        { id: 1, label: "Commande reçue", status: "completed" },
        { id: 2, label: "En préparation", status: "completed" },
        { id: 3, label: "Prise en charge", status: "completed" },
        { id: 4, label: "En transit", status: "active" },
        { id: 5, label: "Livraison", status: "pending" },
    ];

    const handleTrack = () => {
        if (trackingId) {
            // Simuler le tracking
            setPackageStatus({
                id: trackingId,
                currentLocation: "Tunis Centre",
                estimatedDelivery: "15:30",
                driver: "Mohamed Ali",
                phone: "+216 12 345 678",
            });
        }
    };

    return (
        <div className="app-container">
            <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

            <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

            <main className="main-content">
                <div className="page-header">
                    <h1>📍 Suivi en Temps Réel</h1>
                    <p>Suivez votre colis à chaque étape</p>
                </div>

                <div className="content-card">
                    <div className="tracking-search">
                        <div className="search-box">
                            <input type="text" placeholder="Entrez le numéro de suivi" value={trackingId} onChange={(e) => setTrackingId(e.target.value)} />
                            <button onClick={handleTrack} className="btn-primary">
                                <i className="fas fa-search"></i>
                                Suivre
                            </button>
                        </div>

                        <div className="example-tracking">
                            <p>
                                Exemple: <code>#TRK123456</code>
                            </p>
                        </div>
                    </div>

                    {packageStatus && (
                        <div className="tracking-result">
                            <div className="package-info">
                                <h3>Colis #{packageStatus.id}</h3>
                                <div className="info-grid">
                                    <div className="info-item">
                                        <span className="info-label">Localisation actuelle</span>
                                        <span className="info-value">{packageStatus.currentLocation}</span>
                                    </div>
                                    <div className="info-item">
                                        <span className="info-label">Livraison estimée</span>
                                        <span className="info-value">{packageStatus.estimatedDelivery}</span>
                                    </div>
                                    <div className="info-item">
                                        <span className="info-label">Livreur</span>
                                        <span className="info-value">{packageStatus.driver}</span>
                                    </div>
                                    <div className="info-item">
                                        <span className="info-label">Contact</span>
                                        <span className="info-value">{packageStatus.phone}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="tracking-timeline">
                                <h4>Progression de la livraison</h4>
                                <div className="timeline">
                                    {statusSteps.map((step) => (
                                        <div key={step.id} className={`timeline-step ${step.status}`}>
                                            <div className="step-dot"></div>
                                            <div className="step-content">
                                                <h5>{step.label}</h5>
                                                <p>Étape {step.id} sur 5</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
